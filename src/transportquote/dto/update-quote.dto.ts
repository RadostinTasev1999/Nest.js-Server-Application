import {
  IsString,
  IsNotEmpty,
  MinLength,
  IsEmail,
  IsNumber,
  IsInt
} from "class-validator"

export class UpdateTransportquoteDto {
  @IsString()
  transportType: string 
  @IsEmail()
  email: string
  @IsNotEmpty()
  @MinLength(10)
  phone: string
  @IsNotEmpty()
  price: string
  @IsNotEmpty()
  @IsInt()
  miles: number
  @IsString()
  condition: string
}