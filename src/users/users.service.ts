import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entity/user.entity';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { UpdateUserDto } from './dto/updateUser.dto';
import { Payload } from 'src/utils/payload';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User) private readonly userRepo: Repository<User>,
        private decoded: Payload
    ) {}
    
    public async getAllUsers(): Promise<User[]> {
        const user = await this.userRepo.find({
            select:
            {
                id: true,
                name: true,
                email: true,
                role: true,
                createdAt: true,
                updatedAt: true
            }
        });
        if (!user || user.length === 0) throw new NotFoundException('No Users Found Yet');

        return user;
    }

    public async getCurrentUser(AccessToken: string): Promise<User> {
        const payload = await this.decoded.payload(AccessToken);

        const findUser = await this.userRepo.findOne({
            where: { id: payload.id }, select: {
                id: true,
                email: true,
                name: true,
                role: true,
                createdAt: true,
                updatedAt: true
            }
        })
        if (!findUser) throw new NotFoundException('User Not Found');

        return findUser;
    }

    public async updateUser(AccessToken: string, name: UpdateUserDto): Promise<User> {
        const payload = await this.decoded.payload(AccessToken);

        const user = await this.userRepo.findOne({
            where: { id: payload.id }, select: {
                id: true,
                name: true,
                email: true,
                role: true,
                createdAt: true,
                updatedAt: true
            }
        });
        if (!user) throw new NotFoundException('User Not Found');

        user.name = name.name;
        await this.userRepo.save(user);

        return user;
    }
}
