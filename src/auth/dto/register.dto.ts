import { IsEmail, IsNotEmpty, IsString, IsStrongPassword, Length, MaxLength } from "class-validator";

export class RegisterDto {
    @IsNotEmpty({ message: 'Name is required' })
    @IsString({ message: 'Name must be a string' })
    @Length(2, 150, { message: 'Name must be between 2 and 150 characters' })
    name: string;

    @IsNotEmpty({ message: 'Email is required' })
    @IsString({ message: 'Email must be a string' })
    @IsEmail({}, { message: 'Invalid email format' })
    @Length(8, 255, { message: 'Email must be between 8 and 255 characters' })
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

    @IsString({ message: 'Confirm Password must be a string' })
    @IsNotEmpty({ message: 'Confirm Password is required' })
    confirmPassword: string;
}

export class otpRegisterDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(6)
  otp: string;
}