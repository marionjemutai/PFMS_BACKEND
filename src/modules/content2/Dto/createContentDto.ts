import { IsString } from 'class-validator';

export class CreateContent2Dto {
  @IsString()
  title: string;

  @IsString()
  description: string;

}
