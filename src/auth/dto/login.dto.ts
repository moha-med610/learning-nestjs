import { IsEmail, IsNotEmpty, Length, IsString, IsStrongPassword, IsNumber, } from "class-validator";

export class LoginDto {
    @IsEmail({}, { message: 'Invalid email format' })
    @IsNotEmpty({ message: 'Email is required' })
    @Length(5, 255, { message: 'Email must be between 5 and 255 characters' })
    email: string;

    @IsString({ message: 'Password must be a string' })
    @IsNotEmpty({ message: 'Password is required' })
    @Length(8, 100, { message: 'Password must be between 8 and 100 characters' })
    @IsStrongPassword({
        minUppercase: 1,
        minLowercase: 1,
        minSymbols: 1,
    }, {
        message: "Password must contain at least uppercase letter, lowercase letter, and special character"
    })
    password: string;
}

export class InsertLoginOtpDto {
    @IsNotEmpty({ message: 'User ID is required' })
    @IsNumber({}, { message: 'User ID must be a number' })
    userId: number;

    @IsString({ message: 'OTP must be a string' })
    @IsNotEmpty({ message: 'OTP is required' })
    otp: string;
}