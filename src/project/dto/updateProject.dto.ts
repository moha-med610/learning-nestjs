import { IsString, IsNumber, IsArray, IsOptional } from "class-validator";

export class UpdateProjectDto {
    @IsOptional()
    @IsString({ message: 'Country must be a string' })
    country: string;

    @IsOptional()
    @IsArray({ message: 'Service needed must be an array of strings' })
    service_needed: string[];

    @IsOptional()
    @IsNumber({}, { message: 'Budget must be a number' })
    budget: number;
}