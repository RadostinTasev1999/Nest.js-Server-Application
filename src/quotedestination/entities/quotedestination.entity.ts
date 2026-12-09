import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('QuoteDestination')
export class QuotedestinationEntity {
  @PrimaryGeneratedColumn({ type: 'integer' })
  id: number

  @Column({ type: 'jsonb' })
  json_data: any
}
