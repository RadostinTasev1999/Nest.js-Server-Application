import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: 'Admins' })
export class AdminEntity {

  @PrimaryGeneratedColumn({
    type: 'integer'
  })
  id: string

  @Column({
    type: 'timestamptz'
  })
  created_at: Date

  @Column({
    type: 'character varying',
    length: 255,
    nullable: false,
  })
  email: string

  @Column({
    type: 'text',
    nullable: false
  })
  password_hash: string

  @Column({
    type: 'boolean',
    nullable: false,
    default: true
  })
  is_active: boolean

}