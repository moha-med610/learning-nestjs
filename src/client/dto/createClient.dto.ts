import { IsEmail, IsNotEmpty, IsString, Length } from "class-validator";

export class CreateClientDto { 
    @IsNotEmpty({ message: "company name is required" })
    @IsString({ message: "company name must be a string" })
    @Length(3, 150, { message: "company name must be between 3 and 150 characters"})
    company_name: string;

    @IsNotEmpty({ message: "company email is required" })
    @IsEmail({}, { message: "company email must be a valid email" })
    @Length(8, 255, { message: "company email must be between 8 and 255 characters" })
    company_email: string;
}