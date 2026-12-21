import { Column, Entity, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: 'QuoteZips' })
export class ZipEntity {
  @PrimaryColumn({ type: 'varchar', length: 10 })
  id: string
  @Column({ type: 'varchar', length: 10 })
  zip: string
  @Column({ type: 'varchar', length: 100 })
  city: string
  @Column({ type: 'varchar', length: 2 })
  state: string
  @Column({ type: 'varchar', length: 100 })
  state_name: string
  @Column({ type: 'varchar', length: 30, nullable: true })
  type: string
  @Column({ type: 'varchar', length: 5, nullable: true })
  county_fips: string
  @Column({ type: 'varchar', length: 100, nullable: true })
  county_name: string
  @Column({ type: 'varchar', length: 5, array: true, nullable: true })
  county_fips_all: string[] | null
  @Column({ type: 'double precision', nullable: true})
  lat: number
  @Column({ type: 'double precision', nullable: true})
  lng: number
}
