import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TransportquoteEntity } from './entities/transportquote.entity.js'
import { TransportQuoteDto } from './dto/create-quote.dto.js';

@Injectable()
export class TransportquoteService {
  constructor(@InjectRepository(TransportquoteEntity) private readonly transportquoteRepository: Repository<TransportquoteEntity>){}


  async createSingleQuote(body: TransportQuoteDto){

    const transportQuote = this.transportquoteRepository.create({
      pickup_location: body.destinationForm.pickupLocation,
      delivery_location: body.destinationForm.deliveryLocation,
      transport_type: body.destinationForm.transportType,
      year: body.vehicleDetails.year,
      make: body.vehicleDetails.make,
      model: body.vehicleDetails.model,
      email: body.contactDetails.email,
      pickup_date: body.contactDetails.pickupDate,
      phone: body.contactDetails.phone
    })

    return this.transportquoteRepository.save(transportQuote)
  }

  async getSingleRecord(id: number){

    const record = await this.transportquoteRepository.findOneBy({ id })

    return record
  }

}
