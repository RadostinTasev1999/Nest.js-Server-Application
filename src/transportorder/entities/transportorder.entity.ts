import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

type BillingAddress = {
  apartment: string;
  city: string;
  state: string;
  street: string;
  zipCode: string;
};

@Entity('TransportOrder')
export class TransportOrderEntity {
  @PrimaryGeneratedColumn({ 
    type: 'integer'
   })
  id: number

  @Column({
    type: 'integer',
    nullable: true
  })
  quote_id: string


  @CreateDateColumn({
    type: 'timestamptz'
  })
  created_at: Date

  @Column({
    type: 'character varying',
    length: 20
  })
  client_type: string

  @Column({
    type: 'character varying',
    length: 150
  })
  full_name: string

  @Column({
    type: 'character varying',
    length: 254
  })
  email_address: string

  @Column({
    type: 'character varying',
    length: 30
  })
  phone_number: string

  @Column({
    type: 'character varying',
    length: 150,
    nullable: true
  })
  company_name: string

  @Column({
    type: 'character varying',
    length: 150
  })
  pickup_street_address: string


  @Column({
    type: 'text',
    nullable: true
  })
  pickup_address_details: string

  @Column({
    type: 'character varying',
    length: 20
  })
  pickup_address_type: string

  @Column({
    type: 'character varying',
    length: 30
  })
  pickup_contact_person: string


  @Column({
    type: 'character varying',
    length: 150,
    nullable: true
  })
  pickup_accompanying_name: string


  @Column({
    type: 'character varying',
    length: 30,
    nullable: true
  })
  pickup_accompanying_phone: string


  @Column({
    type: 'character varying',
    length: 150
  })
  delivery_street_address: string

  @Column({
    type: 'text',
    nullable: true
  })
  delivery_address_details: string

  @Column({
    type: 'character varying',
    length: 20
  })
  delivery_address_type: string

  @Column({
    type: 'character varying',
    length: 30
  })
  delivery_contact_person: string

  @Column({
    type: 'character varying',
    length: 150,
    nullable: true
  })
  delivery_accompanying_name: string

  @Column({
    type: 'character varying',
    length: 30,
    nullable: true
  })
  delivery_accompanying_phone: string

  @Column({
    type: 'character varying',
    length: 150
  })
  billing_address: string | BillingAddress

  @Column({
    type: 'character varying',
    length: 20
  })
  payment_status: string

}