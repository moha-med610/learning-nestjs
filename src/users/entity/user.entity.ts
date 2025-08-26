import { Client } from "src/client/entity/client.entity";
import { Role } from "src/common/enums/role.enum";
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany } from "typeorm";

@Entity('users')
export class User {
    @PrimaryGeneratedColumn({ type: 'int' })
    id: number;

    @Column({ type: 'varchar', length: 150 })
    name: string;

    @Column({ type: 'varchar', length: 255, unique: true })
    email: string;

    @Column({ type: 'varchar', length: 255 })
    password: string;

    @Column({ type: 'enum', enum: Role, default: Role.Client })
    role: Role;

    @Column({ type: 'varchar', length: 6, nullable: true })
    otp: string | null;

    @Column({ type: 'datetime', nullable: true })
    otpExpiresAt: Date | null;

    @Column({ type: 'boolean', default: false })
    isVerified: boolean;
    
    @OneToMany(() => Client, client => client.id)
    clients: Client[];

    @CreateDateColumn({ type: 'timestamp', default: () => "CURRENT_TIMESTAMP(6)" })
    createdAt: Date;

    @UpdateDateColumn({ type: 'timestamp', default: () => "CURRENT_TIMESTAMP(6)", onUpdate: "CURRENT_TIMESTAMP(6)" })
    updatedAt: Date;
} 