import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Client } from './entity/client.entity';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { CreateClientDto } from './dto/createClient.dto';
import { Payload } from 'src/utils/payload';

@Injectable()
export class ClientService {
    constructor(
        @InjectRepository(Client) private clientRepo: Repository<Client>,
        private decoded: Payload
    ) { }

    public async createClient(accessToken: string, data: CreateClientDto): Promise<Client> {
        const payload = await this.decoded.payload(accessToken);

        const existsEmail = await this.clientRepo.findOne({ where: { company_email: data.company_email } });
        if (existsEmail) throw new BadRequestException('email already exists')

        const client = await this.clientRepo.create({
            company_name: data.company_name,
            company_email: data.company_email,
            user: payload.id
        })
        await this.clientRepo.save(client);

        return client;
    }

    public async getClientByUserId(accessToken: string): Promise<Client[] | null> {
        const payload = await this.decoded.payload(accessToken);

        const client = await this.clientRepo.find({
            where: {
                user: {
                    id: payload.id
                }
            }
        });

        return client;
    }

    public async getAllClients(): Promise<Client[]> {
        const clients = await this.clientRepo.find();
        if (!clients) throw new NotFoundException('no clients found Yet');
        return clients;
    }
}
