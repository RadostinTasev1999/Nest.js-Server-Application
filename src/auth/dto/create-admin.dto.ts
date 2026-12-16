import {
  IsString,
  IsNotEmpty,
  MinLength,
  IsEmail
} from "class-validator"

export class CreateAdminDto {
  @IsEmail()
  @IsNotEmpty()
  email: string
  @MinLength(8)
  password: string
}