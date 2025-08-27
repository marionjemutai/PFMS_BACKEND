import { Controller, Post, Body, Get } from '@nestjs/common';
import { Content1Service } from './content1.service';
import { CreateContent1Dto } from './Dto/createContentDto';
import { Content1} from './entity/content1';

@Controller('content1')
export class Content1Controller {
  constructor(private readonly contentService: Content1Service) {}

  @Post()
  async createOrUpdate(@Body() createContentDto: CreateContent1Dto): Promise<Content1> {
    return this.contentService.createOrUpdate(createContentDto);
  }

  @Get()
  async findAll(): Promise<Content1[]> {
    return this.contentService.findAll();
  }

  @Get('main_title')
  async findTitlesAndDescriptions(): Promise<{ main_title: string; heading: string; description: string }[]> {
    return this.contentService.findTitleAndDescription();
  }
}
