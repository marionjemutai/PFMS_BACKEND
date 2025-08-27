import { Body, Controller, Get, Post } from '@nestjs/common';
import { Content2Service } from './content2.service';
import { CreateContent2Dto } from './Dto/createContentDto';
import { Content2 } from './entity/content2.entity';

@Controller('content2')
export class Content2Controller {
  constructor(private readonly contentService: Content2Service) {}

  @Post()
  async createOrUpdate(@Body() createContent2Dto: CreateContent2Dto): Promise<Content2> {
    return this.contentService.createOrUpdate(createContent2Dto);
  }

  @Get()
  async findAll(): Promise<Content2[]> {
    return this.contentService.findAll();
  }

  @Get('title')
  async findTitleAndDescription(): Promise<{ title: string; description: string }[]> {
    return this.contentService.findTitleAndDescription();
  }
}
