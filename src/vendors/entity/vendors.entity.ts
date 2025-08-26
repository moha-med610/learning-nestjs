import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('vendors')
export class Vendor {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', length: 150 })
    name: string;

    @Column({ type: 'simple-array' })
    countries_supported: string[];

    @Column({ type: 'simple-array' })
    services_offered: string[];

    @Column({ type: 'decimal', precision: 2, scale: 1 })
    rating: number;

    @Column({ type: 'int' })
    response_sla_hours: number;

    // @OneToMany(() => Match, match => match.vendor)
    // matches: Matches[];

    @CreateDateColumn({ type: 'timestamp', default: () => "CURRENT_TIMESTAMP(6)" })
    createdAt: Date;
        
        @UpdateDateColumn({ type: 'timestamp', default: () => "CURRENT_TIMESTAMP(6)", onUpdate: "CURRENT_TIMESTAMP(6)" })
    updatedAt: Date;
}