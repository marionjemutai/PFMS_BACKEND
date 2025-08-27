import { IsString } from 'class-validator';

export class CreateContent1Dto {
  @IsString()
  main_title: string;

  @IsString()
  heading: string;

  @IsString()
  description: string;

  @IsString()
  image_url: string;
}
