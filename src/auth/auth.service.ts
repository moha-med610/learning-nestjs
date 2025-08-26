import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MailerService } from "@nestjs-modules/mailer";
import { Cache } from 'cache-manager';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import * as bcrypt from 'bcrypt';

import { JwtType } from 'src/utils/types';
import { otpRegisterDto, RegisterDto } from './dto/register.dto';
import { InsertLoginOtpDto, LoginDto } from './dto/login.dto';
import { User } from 'src/users/entity/user.entity';
import { ILoginRes, IRegisterRes, IVerifyOtpRes } from 'src/interfaces/response.interface';
import { Status } from 'src/common/enums/status.enum';
import { ICacheData } from 'src/interfaces/cacheDate.interface';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User) private readonly userRepo: Repository<User>,
        @Inject(CACHE_MANAGER) private cache: Cache,
        private JWT: JwtService,
        private readonly mailService: MailerService
    ) {}
    
    public async register(registerData: RegisterDto): Promise<IRegisterRes> {
        const existingUser = await this.userRepo.findOne({ where: { email: registerData.email } });
        if (existingUser) throw new BadRequestException('User already exists');

        if (registerData.password !== registerData.confirmPassword) throw new BadRequestException('Passwords do not match');

        const hashedPassword = await bcrypt.hash(registerData.password, 10);
        const otp = this.generateOtp();

        await this.cache.del(registerData.email);

        await this.cache.set(registerData.email, {
            name: registerData.name,
            email: registerData.email,
            password: hashedPassword,
            otp
        }, 5 * 60 * 1000);

        this.sendOtp(registerData.email, otp).catch(err => {
            console.error('Error sending OTP:', err);
        });

        return {
            status: Status.Success,
            email: registerData.email,
            message: 'Registration successful, please check your email for the OTP'
        }
    }

    public async insertRegisterOtp(data: otpRegisterDto): Promise<IVerifyOtpRes> {
        const getUserFromCache = await this.cache.get<ICacheData>(data.email);
        if (!getUserFromCache) throw new BadRequestException('No pending registration found');

        if (getUserFromCache.otp !== data.otp) throw new BadRequestException('Invalid OTP');

        const saveUser = this.userRepo.create({
            name: getUserFromCache.name,
            email: getUserFromCache.email,
            password: getUserFromCache.password,
            isVerified: true
        })
        await this.userRepo.save(saveUser);

        await this.cache.del(data.email);

        const token = await this.generateToken({ id: saveUser.id, role: saveUser.role });

        return {
            status: Status.Success,
            message: 'Your account has been successfully verified',
            AccessToken: token
        };
    }

    public async login(data: LoginDto): Promise<ILoginRes> {
        const findUser = await this.userRepo.findOne({ where: { email: data.email } });
        if (!findUser) throw new BadRequestException('Invalid credentials');

        const comparePassword = await bcrypt.compare(data.password, findUser.password);
        if (!comparePassword) throw new BadRequestException('Invalid credentials');

        const otp = this.generateOtp();

        findUser.otp = otp;
        findUser.otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000);

        await this.userRepo.save(findUser);

        this.sendOtp(findUser.email, otp).catch(err => {
            console.error('Error sending OTP:', err);
        });

        return {
            status: Status.Success,
            userId: findUser.id,
            message: "Login successful, please check your email for the OTP"
        }
    }

    public async insertLoginOtp(data: InsertLoginOtpDto): Promise<IVerifyOtpRes> {
        const findUser = await this.userRepo.findOne({ where: { id: data.userId } });
        if (findUser?.otp !== data.otp) throw new BadRequestException('Invalid OTP');
        if (!findUser.otpExpiresAt || findUser?.otpExpiresAt <= new Date()) throw new BadRequestException('OTP has expired');

        findUser.otp = null;
        findUser.otpExpiresAt = null;
        await this.userRepo.save(findUser);

        const token = await this.generateToken({ id: findUser.id, role: findUser.role });

        return {
            status: Status.Success,
            message: 'OTP verified successfully',
            AccessToken: token
        };
    }
    
    private async generateToken(payload: JwtType) {
        return await this.JWT.signAsync(payload);
    }

    private generateOtp() {
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        return otp;
    }

    private async sendOtp(to: string, otp: string) {
        return await this.mailService.sendMail({
            from: 'Expanders Task <noreply@expanders.com>',
            to,
            subject: 'Verification Code',
            html: `<div style="font-family:Arial,sans-serif; padding:20px; background:#f9f9f9;">
                    <div style="max-width:600px; margin:auto; background:white; padding:30px; border-radius:8px; box-shadow:0 0 10px rgba(0,0,0,0.1);">
                        <h2 style="color:#4CAF50;">Expanders Task</h2>
                        <p style="font-size:16px; color:#333;">Your verification code is:</p>
                        <div style="font-size:32px; font-weight:bold; color:#4CAF50; margin:20px 0;">${otp}</div>
                        <p style="font-size:14px; color:#777;">This code is valid for 5 minutes. Please don’t share it with anyone.</p>
                        <hr style="margin:30px 0;">
                        <p style="font-size:12px; color:#aaa;">If you didn’t request this, please ignore this email.</p>
                    </div>
                </div>`,
        });
    }
}
