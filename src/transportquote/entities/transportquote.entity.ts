import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('TransportQuote')
export class TransportquoteEntity {

  @PrimaryGeneratedColumn({ type: 'integer' })
  id: number

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date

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

  @Column({ 
    type: 'numeric', 
    precision: 10,
    nullable: true
  })
  price: string | null

  @Column({ 
    type: 'integer',
    nullable: true
   })
  miles: number | null

  @Column({ 
    type: 'character varying',
    length: 20,
    nullable: true
   })
  vehicle_condition: string | null
}