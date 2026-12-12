import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('TransportQuote')
export class TransportquoteEntity {

  @PrimaryGeneratedColumn({ type: 'integer' })
  id: number

  @Column({ type: 'character varying' })
  pickup_location: string

  @Column({ type: 'character varying' })
  delivery_location: string

  @Column({ type: 'character varying' })
  transport_type: string

  @Column({ type: 'smallint' })
  year: number

  @Column({ type: 'character varying' })
  make: string

  @Column({ type: 'character varying' })
  model: string

  @Column({ type: 'character varying' })
  email: string

  @Column({ type: 'character varying' })
  pickup_date: string

  @Column({ type: 'character varying' })
  phone: string
}