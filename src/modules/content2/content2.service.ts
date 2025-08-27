import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Content2 } from './entity/content2.entity'; 
import { CreateContent2Dto } from '../content2/Dto/createContentDto';

@Injectable()
export class Content2Service {
  constructor(
    @InjectRepository(Content2)
    private readonly contentRepository: Repository<Content2>,
  ) {}

  async createOrUpdate(dto: CreateContent2Dto): Promise<Content2> {
    try {
    let content = await this.contentRepository.findOne({ where: { id: 1 } });
      if (content) {
        content.title = dto.title;
        content.description = dto.description;
      } else {
        content = this.contentRepository.create(dto);
      }

      return await this.contentRepository.save(content);
    } catch (error) {
      console.error('Content2Service.createOrUpdate error:', error);
      throw new InternalServerErrorException('Failed to save content');
    }
  }

  async findAll(): Promise<Content2[]> {
    try {
      return await this.contentRepository.find();
    } catch (error) {
      console.error('Content2Service.findAll error:', error);
      throw new InternalServerErrorException('Failed to fetch content');
    }
  }

  async findAllOrdered(): Promise<Content2[]> {
    try {
      return await this.contentRepository
        .createQueryBuilder('content2')
        .orderBy('content2.id', 'ASC')
        .addOrderBy('content2.title', 'DESC') 
        .getMany();
    } catch (error) {
      console.error('Content2Service.findAllOrdered error:', error);
      throw new InternalServerErrorException('Failed to fetch ordered content');
    }
  }

  async findTitleAndDescription(): Promise<{ title: string; description: string }[]> {
    try {
      return await this.contentRepository
        .createQueryBuilder('content')
        .select(['content.title', 'content.description'])
        .getMany();
    } catch (error) {
      console.error('Content2Service.findTitleAndDescription error:', error);
      throw new InternalServerErrorException('Failed to fetch selected fields');
    }
  }
}
