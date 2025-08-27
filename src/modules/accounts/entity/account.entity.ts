import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { IsEmail, IsNotEmpty } from 'class-validator';

@Entity('account')
export class Account {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 100 })
  @IsNotEmpty({ message: 'Username should not be empty' })
  username: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  @IsEmail({}, { message: 'Email must be a valid email' })
  email: string;

  @Column({ type: 'varchar', length: 255 })
  @IsNotEmpty({ message: 'Password should not be empty' })
  password: string;

  @Column({ type: 'varchar', length: 100 })
  @IsNotEmpty({ message: 'Country should not be empty' })
  country: string;

  @Column({ type: 'varchar', length: 150 })
  @IsNotEmpty({ message: 'Business name should not be empty' })
  businessName: string;
}
