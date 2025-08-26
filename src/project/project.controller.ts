import { Body, Controller, Post, UseGuards, Request, Get, Put, Param, ParseIntPipe } from '@nestjs/common';
import { ProjectService } from './project.service';
import { JwtAuthGuard } from 'src/common/guards/auth.gurad';
import { ProjectDto } from './dto/project.dto';
import { Payload } from 'src/utils/payload';
import { UpdateProjectDto } from './dto/updateProject.dto';
import { RolesGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { Role } from 'src/common/enums/role.enum';
import { StatusDto } from './dto/status.dto';

@Controller('project')
@UseGuards(JwtAuthGuard)    
export class ProjectController {
    constructor(
        private readonly projectService: ProjectService,
        private readonly decoded: Payload
    ) { }

    @Post()
    public async createProject(@Body() data: ProjectDto, @Request() req: Request) {
        const token = this.decoded.token(req.headers['authorization']);
        return await this.projectService.createProject(data, token);
    }

    @Get()
    public async getProjectByClient(@Request() req: Request) {
        const token = this.decoded.token(req.headers['authorization']);
        return await this.projectService.getProjectsByClient(token);
    }

    @Get('single/:id')
    public async getProject(@Param('id', ParseIntPipe) id: number, @Request() req: Request) {
        const token = this.decoded.token(req.headers['authorization']);
        return await this.projectService.getProjectById(id, token);
    }

    @Put(':id')
    public async updateProject(@Param('id', ParseIntPipe) id: number, @Body() data: UpdateProjectDto, @Request() req: Request) {
        const token = this.decoded.token(req.headers['authorization']);
        console.log(id);
        return await this.projectService.updateProject(id, data, token);
    }

    // admin routes
    @Get('admin')
    @UseGuards(RolesGuard)
    @Roles(Role.Admin)
    public async getAllProjects() {
        return await this.projectService.getAllProjects();
    }

    @Put('admin/:id')
    @UseGuards(RolesGuard)
    @Roles(Role.Admin)
    public async updateProjectStatus(@Param('id', ParseIntPipe) id: number, @Body() data: StatusDto) {
        return await this.projectService.updateProjectStatus(id, data);
    }
}
