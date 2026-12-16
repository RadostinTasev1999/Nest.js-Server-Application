import { IsISBN, Min, ValidateNested } from "class-validator";
import { Type } from "class-transformer";
import {
  IsString,
  IsNotEmpty,
  MinLength,
  IsEmail
} from "class-validator"

class TransportFormDto {
  @IsString()
  clientType: string;
  @IsNotEmpty()
  fullName: string;
  @IsEmail()
  emailAddress: string;
  @MinLength(10)
  phoneNumber: string;
  @IsNotEmpty()
  companyName?: string;
}

class VehiclePickupFormDto {
  @IsString()
  @IsNotEmpty()
  streetAddress: string;
  addressDetails: string;
  @IsString()
  addressType: string;
  @IsString()
  contactPerson: string;
  @IsString()
  accompanyingName?: string;
  @MinLength(10)
  accompanyingPhone?: string;
}

class VehicleDeliveryFormDto {
  @IsString()
  @IsNotEmpty()
  streetAddress: string;

  addressDetails: string;
  @IsString()
  addressType: string;
  @IsString()
  contactPerson: string;
  @IsString()
  accompanyingName?: string;
  @MinLength(10)
  accompanyingPhone?: string;

  showAccompanyingInputs: boolean;
}

class BookShipmentFormDto {
  @IsString()
  @IsNotEmpty()
  cardNumber: string;
  @IsString()
  @IsNotEmpty()
  fullNameCard: string;
  @IsNotEmpty()
  expDate: string;
  @IsNotEmpty()
  securityCode: string;
 
  billingAddress: BillingAddressDto | string;
}

class BillingAddressDto {
  street: string;
  apartment: string;
  city: string;
  state: string;
  zipCode: string;
}

export class CreateOrderDto {
  @ValidateNested() // -> validate nested properties with ValidationPipe
  @Type(() => TransportFormDto)
  transportForm: TransportFormDto
  @Type(() => VehiclePickupFormDto)
  vehiclePickupForm: VehiclePickupFormDto
  @Type(() => VehicleDeliveryFormDto)
  vehicleDeliveryForm: VehicleDeliveryFormDto
  @Type(() => BookShipmentFormDto)
  bookShipmentForm: BookShipmentFormDto
}
