import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { otpRegisterDto, RegisterDto } from "./dto/register.dto"
import { AuthService } from './auth.service';
import { InsertLoginOtpDto, LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('register')
    @HttpCode(200)
    public async register(@Body() data: RegisterDto) {
        return await this.authService.register(data);
    }

    @Post('register-otp')
    public async registerOtp(@Body() data: otpRegisterDto) {
        return await this.authService.insertRegisterOtp(data);
    }

    @Post('login')
    @HttpCode(200)
    public async login(@Body() data: LoginDto) {
        return await this.authService.login(data);
    }

    @Post('login-otp')
    @HttpCode(200)
    public async loginOtp(@Body() data: InsertLoginOtpDto) {
        return await this.authService.insertLoginOtp(data);
    }
}
