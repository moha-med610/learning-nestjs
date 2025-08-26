import { Module } from '@nestjs/common';
import { ProjectService } from './project.service';
import { ProjectController } from './project.controller';
import { Project } from './entity/project.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Client } from 'src/client/entity/client.entity';
import { User } from 'src/users/entity/user.entity';
import { Payload } from 'src/utils/payload';

@Module({
  imports: [TypeOrmModule.forFeature([Project]),
  TypeOrmModule.forFeature([User]),
    TypeOrmModule.forFeature([Client]),
  ],
  providers: [ProjectService, Payload],
  controllers: [ProjectController]
})
export class ProjectModule {}
