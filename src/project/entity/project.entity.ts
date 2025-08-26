import { Column, CreateDateColumn, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { ProjectStatus } from "src/common/enums/projectStatus.enum";
import { Client } from "src/client/entity/client.entity";

@Entity('projects')
export class Project {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', length: 150 })
    country: string;

    @Column({ type: 'simple-array' })
    service_needed: string[];

    @Column({ type: 'int' })
    budget: number;

    @Column({ type: 'enum', enum: ProjectStatus, default: ProjectStatus.PENDING })
    status: ProjectStatus;

    @ManyToOne(() => Client, client => client.projects)
    client: Client;

    // @OneToMany(() => Match, matches => matches.project)
    // matches: Matches[];

    @CreateDateColumn({ type: 'timestamp', default: () => "CURRENT_TIMESTAMP(6)" })
    createdAt: Date;
    
    @UpdateDateColumn({ type: 'timestamp', default: () => "CURRENT_TIMESTAMP(6)", onUpdate: "CURRENT_TIMESTAMP(6)" })
    updatedAt: Date;
}