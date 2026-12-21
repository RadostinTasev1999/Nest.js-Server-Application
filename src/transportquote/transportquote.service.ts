import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull, Not } from 'typeorm';
import { TransportquoteEntity } from './entities/transportquote.entity.js'
import { TransportQuoteDto } from './dto/create-quote.dto.js';
import { UpdateTransportquoteDto } from './dto/update-quote.dto.js';

@Injectable()
export class TransportquoteService {
  constructor(@InjectRepository(TransportquoteEntity) private readonly transportquoteRepository: Repository<TransportquoteEntity>){}

  async getAllQuotes(){

    return this.transportquoteRepository.find()
  }

  async getConfirmedQuotes() {

    const [confirmedQuotes, confirmedQuotesCount] = await this.transportquoteRepository.findAndCountBy({
      price: Not(IsNull()),
      miles: Not(IsNull()),
      vehicle_condition: Not(IsNull())
    })

    return confirmedQuotesCount

  }

  async getUnbookedQuotes(){

    const unbooked_quotes = await this.transportquoteRepository.find({
      where : {
        price: IsNull(),
        miles: IsNull(),
        vehicle_condition: IsNull()
      }
    })

    return unbooked_quotes
  }

  async getQuotesCount() {
    return this.transportquoteRepository.count()
  }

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

  async updateSingleQuote(updateQuoteDto: UpdateTransportquoteDto, id: number){
      

      await this.transportquoteRepository.update({ id },
        {
          transport_type: updateQuoteDto.transportType,
          email: updateQuoteDto.email,
          phone: updateQuoteDto.phone,
          price: updateQuoteDto.price,
          miles: updateQuoteDto.miles,
          vehicle_condition: updateQuoteDto.condition
        }
      )

      return { 
        success: true,
        message: `Transport Quote ${id} has been successfully updated!`
      }

      /*
        Parameters in updateSingleQuote function are: {
  transportType: 'open',
  email: 'radostin@gmail.com',
  phone: '(555) 321-2232',
  price: 359,
  miles: 335,
  condition: 'running'
} 17
      */
  }

  async getSingleRecord(id: number){
    // 21
    const record = await this.transportquoteRepository.findOneBy({ id })

    return record
  }

  async getTransportQuotePrice(id: number){

    const quote_data = await this.transportquoteRepository.findOneBy({ id })
    
    const price = quote_data?.price

    return price

  }

}
