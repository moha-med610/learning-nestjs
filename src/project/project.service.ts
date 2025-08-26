import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Project } from './entity/project.entity';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { ProjectDto } from './dto/project.dto';
import { User } from 'src/users/entity/user.entity';
import { Client } from 'src/client/entity/client.entity';
import { UpdateProjectDto } from './dto/updateProject.dto';
import { Payload } from 'src/utils/payload';
import { StatusDto } from './dto/status.dto';

@Injectable()
export class ProjectService {
    constructor(
        @InjectRepository(Client) private clientRepo: Repository<Client>,
        @InjectRepository(Project) private projectRepo: Repository<Project>,
        private decoded: Payload
    ) { }
    
    public async createProject(data: ProjectDto, accessToken: string): Promise<Project> {
        const payload = await this.decoded.payload(accessToken);

        const getClient = await this.clientRepo.findOne({
            where: {
                user: {
                    id: payload.id
                }
            }
        })
        if (!getClient) throw new NotFoundException('Client not found');

        const project = this.projectRepo.create({
            ...data,
            client: getClient,
        })
        return await this.projectRepo.save(project);
    }

    public async getProjectsByClient(accessToken: string): Promise<Project[]> {
        const payload = await this.decoded.payload(accessToken);

        const getClient = await this.clientRepo.findOne({
            where: {
                user: {
                    id: payload.id
                }
            }
        })
        if (!getClient) throw new NotFoundException('Client not found');

        const projects = await this.projectRepo.find({
            where: {
                client: {
                    id: getClient.id
                }
            }
        })
        if (projects.length === 0) throw new NotFoundException('No projects found');
        
        return projects;
    }

    public async getProjectById(id: number, accessToken: string): Promise<Project> {
        const payload = await this.decoded.payload(accessToken);

        const getClient = await this.clientRepo.findOne({
            where: {
                user: {
                    id: payload.id
                }
            }
        })
        if (!getClient) throw new NotFoundException('Client not found');

        const project = await this.projectRepo.findOne({
            where: {
                id: id,
                client: {
                    id: getClient.id
                }
            },
        })
        if (!project) throw new NotFoundException('Project not found');

        return project;
    }

    public async updateProject(id: number, data: UpdateProjectDto, accessToken: string): Promise<Project> {
        const payload = await this.decoded.payload(accessToken);
        
        const getClient = await this.clientRepo.findOne({
            where: {
                user: {
                    id: payload.id
                }
            }
        })
        if (!getClient) throw new NotFoundException('Client not found');

        const project = await this.projectRepo.findOne({
            where: {
                id: id,
                client: {
                    id: getClient.id
                }
            },
            relations: {
                client: true
            }
        })
        if (!project) throw new NotFoundException('Project not found');

        this.projectRepo.merge(project, data);
        return await this.projectRepo.save(project);
    }

    public async getAllProjects(): Promise<Project[]> {
        return await this.projectRepo.find({ relations: { client: true } });
    }

    public async updateProjectStatus(id: number, data: StatusDto) {
        const project = await this.projectRepo.findOne({
            where: {
                id: id
            }, relations: {
                client: true
            }
        })
        if (!project) throw new NotFoundException('Project not found');

        this.projectRepo.merge(project, data);
        return await this.projectRepo.save(project);
     }
}
