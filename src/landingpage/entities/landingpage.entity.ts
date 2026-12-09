import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('LandingPageData')
export class LandingpageEntity {

  @PrimaryGeneratedColumn({ type: 'integer' })
  id: number

  @Column({ type: 'jsonb' })
  json_data: any
}