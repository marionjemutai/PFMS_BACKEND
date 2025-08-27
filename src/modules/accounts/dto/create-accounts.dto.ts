//create-accounts.dto.ts
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';
import { Expose } from 'class-transformer';

export class CreateAccountsDto {
  @IsNotEmpty()
  username: string;

  @IsEmail()
  email: string;

  @MinLength(3)
  password: string;

   @IsNotEmpty()
  country: string;

 @IsNotEmpty()
  businessName: string;
}
