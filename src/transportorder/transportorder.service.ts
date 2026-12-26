import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TransportOrderEntity } from './entities/transportorder.entity.js';
import { CreateOrderDto } from './dto/create-order.dto.js';


@Injectable()
export class TransportorderService {

  constructor(@InjectRepository(TransportOrderEntity) private readonly transportOrderRepository: Repository<TransportOrderEntity>){}

  async getOrderByQuoteId(quoteId: string) {
    return this.transportOrderRepository.findOneBy({
      quote_id: quoteId
    })
  }

  async getOrdersByLimit(limit: number) {

    const records = await this.transportOrderRepository.find({
      order: { created_at: 'DESC', id: 'DESC'},
      take: limit
    })

    return records

  }

  async getOrdersCount(){
    return this.transportOrderRepository.count()
  }

  async getAllOrders() {
    return this.transportOrderRepository.find();
  }

  async createOrder(quote_id: string, createOrderDto: CreateOrderDto){

    const formatBillingAddress = (address: CreateOrderDto['bookShipmentForm']['billingAddress']) => {

      if (typeof address === 'string') {
        return address
      }

      const { street, apartment, city, state, zipCode } = address

      const formatted_address = `${street} Street, Apt.${apartment}, ${city} ${state} ${zipCode}`
      
      return formatted_address

    }
    

    const transportOrder = this.transportOrderRepository.create({
      quote_id: quote_id,
      client_type: createOrderDto.transportForm.clientType,
      full_name: createOrderDto.transportForm.fullName,
      email_address: createOrderDto.transportForm.emailAddress,
      phone_number: createOrderDto.transportForm.phoneNumber,
      company_name: createOrderDto.transportForm.companyName,
      pickup_street_address: createOrderDto.vehiclePickupForm.streetAddress,
      pickup_address_details: createOrderDto.vehiclePickupForm.addressDetails,
      pickup_address_type: createOrderDto.vehiclePickupForm.addressType,
      pickup_contact_person: createOrderDto.vehiclePickupForm.contactPerson,
      pickup_accompanying_name: createOrderDto.vehiclePickupForm.accompanyingName,
      pickup_accompanying_phone: createOrderDto.vehiclePickupForm.accompanyingPhone,
      delivery_street_address: createOrderDto.vehicleDeliveryForm.streetAddress,
      delivery_address_details: createOrderDto.vehicleDeliveryForm.addressDetails,
      delivery_address_type: createOrderDto.vehicleDeliveryForm.addressType,
      delivery_contact_person: createOrderDto.vehicleDeliveryForm.contactPerson,
      delivery_accompanying_name: createOrderDto.vehicleDeliveryForm.accompanyingName,
      delivery_accompanying_phone: createOrderDto.vehicleDeliveryForm.accompanyingPhone,
      billing_address: formatBillingAddress(createOrderDto.bookShipmentForm.billingAddress),
      payment_status: "success"
    })

    return this.transportOrderRepository.save(transportOrder)

    

  }

}