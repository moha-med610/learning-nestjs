import { IsString, IsNumber, IsNotEmpty, IsArray } from "class-validator";

export class ProjectDto {
    @IsNotEmpty({ message: 'Country is required' })
    @IsString({ message: 'Country must be a string' })
    country: string;

    @IsNotEmpty({ message: 'Project name is required' })
    @IsArray({ message: 'Service needed must be an array of strings' })
    service_needed: string[];

    @IsNotEmpty({ message: 'Budget is required' })
    @IsNumber({}, { message: 'Budget must be a number' })
    budget: number;
}