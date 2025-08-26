import { IsOptional, IsString, Length } from "class-validator";

export class UpdateUserDto { 
    @IsOptional({ message: 'Name is required' })
    @IsString({ message: 'Name must be a string' })
    @Length(2, 150, { message: 'Name must be between 2 and 150 characters' })
    name: string;
}