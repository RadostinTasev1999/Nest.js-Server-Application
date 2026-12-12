import { 
  IsString,
  IsNotEmpty,
  MinLength,
  IsEmail
 } from "class-validator"

 import { ValidateNested } from "class-validator"
 import { Type } from "class-transformer"

class DestinationFormDto {
  @IsString() // -> Ensures the field is a string.
  @IsNotEmpty() // -> Ensures the field is not empty
  pickupLocation: string
  @IsString()
  @IsNotEmpty()
  deliveryLocation: string
  @IsString()
  @IsNotEmpty()
  transportType: string
}

class VehicleDetailsDto {
  
  @IsNotEmpty()
  year: number
  @IsString()
  @IsNotEmpty()
  make: string
  @IsString()
  @IsNotEmpty()
  model: string
}

class ContactDetailsDto {
  @IsEmail()
  @IsNotEmpty()
  email: string
  @IsNotEmpty()
  pickupDate: string
  @IsString()
  @MinLength(10)
  phone: string
}

export class TransportQuoteDto {
  @ValidateNested() // -> validate nested properties with ValidationPipe
  @Type(() => DestinationFormDto)
  destinationForm: DestinationFormDto
  @ValidateNested()
  @Type(() => VehicleDetailsDto)
  vehicleDetails: VehicleDetailsDto
  @ValidateNested()
  @Type(() => ContactDetailsDto)
  contactDetails: ContactDetailsDto
}