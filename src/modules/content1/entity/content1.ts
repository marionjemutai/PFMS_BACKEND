import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Content1 {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  main_title: string;

  @Column('text')  
  heading: string;

  @Column('text')
  description: string;

  @Column()
  image_url: string;
}
