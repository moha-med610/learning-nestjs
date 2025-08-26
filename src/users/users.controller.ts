import { Body, Controller, Get, Patch, Req, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { RolesGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { Role } from 'src/common/enums/role.enum';
import { JwtAuthGuard } from 'src/common/guards/auth.gurad';
import { UpdateUserDto } from './dto/updateUser.dto';
import { Payload } from 'src/utils/payload';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
    constructor(private readonly usersService: UsersService,
        private readonly decoded: Payload
    ) { }

    @Get('admin')
    @UseGuards(RolesGuard)
    @Roles(Role.Admin)
    public async getAllUsers() {
        return await this.usersService.getAllUsers();
    }

    @Get('current-user')
    public async getCurrentUser(@Req() req: Request) {
        const token = this.decoded.token(req.headers['authorization']);
        return await this.usersService.getCurrentUser(token);
    }

    @Patch('update-user')
    public async updateUser(@Req() req: Request, @Body() name: UpdateUserDto) {
        const token = this.decoded.token(req.headers['authorization']);
        return await this.usersService.updateUser(token, name);
    }
}