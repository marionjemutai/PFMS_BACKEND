import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Content1 } from './entity/content1';
import { CreateContent1Dto } from './Dto/createContentDto';

@Injectable()
export class Content1Service {
  constructor(
    @InjectRepository(Content1)
    private readonly contentRepository: Repository<Content1>,
  ) {}

  async createOrUpdate(dto: CreateContent1Dto): Promise<Content1> {
    try {
      let content = await this.contentRepository.findOne({ where: {} });
      if (content) {
        content.main_title = dto.main_title;
        content.heading = dto.heading;
        content.description = dto.description;
        content.image_url = dto.image_url;
      } else {
        content = this.contentRepository.create(dto);
      }
      return await this.contentRepository.save(content);
    } catch (error) {
      console.error('Service.createOrUpdate error:', error);
      throw new InternalServerErrorException('Failed to save content');
    }
  }

  async findAll(): Promise<Content1[]> {
    try {
      return this.contentRepository.find();
    } catch (error) {
      console.error('FindAll error:', error);
      throw new InternalServerErrorException('Failed to fetch content');
    }
  }

  async findAllOrdered(): Promise<Content1[]> {
    try {
      return this.contentRepository
        .createQueryBuilder('content1')
        .orderBy('content1.id', 'ASC')
        .addOrderBy('content1.main_title', 'DESC')
        .getMany();
    } catch (error) {
      console.error('FindAllOrdered error:', error);
      throw new InternalServerErrorException('Failed to fetch ordered content');
    }
  }

  async findTitleAndDescription(): Promise<{ main_title: string; heading: string; description: string }[]> {
    try {
      return this.contentRepository
        .createQueryBuilder('content')
        .select(['content.main_title', 'content.heading', 'content.description'])
        .getRawMany();
    } catch (error) {
      console.error('FindTitleAndDescription error:', error);
      throw new InternalServerErrorException('Failed to fetch selected fields');
    }
  }
}
