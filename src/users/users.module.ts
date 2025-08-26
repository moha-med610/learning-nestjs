import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entity/user.entity';
import { Payload } from 'src/utils/payload';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [UsersService, Payload],
  controllers: [UsersController]
})
export class UsersModule {}
