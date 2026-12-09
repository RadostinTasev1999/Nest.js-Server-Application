import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";



@Entity('HeaderData')
export class Header {

  @PrimaryGeneratedColumn({ type: 'int' })
  id: number

  @Column({ type: 'jsonb' })
  json_data: any
}