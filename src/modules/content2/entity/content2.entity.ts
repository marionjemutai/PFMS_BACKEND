import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Content2 {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column('text')
  description: string;
}
