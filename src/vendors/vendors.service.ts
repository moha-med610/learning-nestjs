import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Vendor } from './entity/vendors.entity';
import { Repository } from 'typeorm';

@Injectable()
export class VendorsService {
    constructor(
        @InjectRepository(Vendor) private readonly vendorRepo: Repository<Vendor>,
        
    ) {}
}
