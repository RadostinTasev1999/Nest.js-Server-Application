import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('FooterData')
export class FooterEntity {

@PrimaryGeneratedColumn({ type: 'integer' })
  id: number

@Column({ type: 'jsonb' })
json_data: any

}