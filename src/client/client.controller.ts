import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/common/guards/auth.gurad';
import { ClientService } from './client.service';
import { CreateClientDto } from './dto/createClient.dto';
import { RolesGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { Role } from 'src/common/enums/role.enum';
import { Payload } from 'src/utils/payload';

@Controller('client')
@UseGuards(JwtAuthGuard)
export class ClientController {
    constructor(
        private readonly clientService: ClientService,
        private readonly decoded: Payload
    ) { }
    
    @Post('create-client')
    async createClient(@Req() req: Request, @Body() data: CreateClientDto) {
        const token = this.decoded.token(req.headers['authorization']);
        return await this.clientService.createClient(token, data);
    }

    @Get()
    public async getClient(@Req() req: Request) {
        const token = this.decoded.token(req.headers['authorization']);
        return await this.clientService.getClientByUserId(token);
    }

    @Get('admin')
    @UseGuards(RolesGuard)
    @Roles(Role.Admin)
    public async getAllClients() {
        return await this.clientService.getAllClients();
    }
}
