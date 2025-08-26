import { Module } from '@nestjs/common';
import { ClientService } from './client.service';
import { ClientController } from './client.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Client } from './entity/client.entity';
import { Payload } from 'src/utils/payload';

@Module({
  imports: [TypeOrmModule.forFeature([Client])],
  providers: [ClientService, Payload],
  controllers: [ClientController]
})
export class ClientModule {}
