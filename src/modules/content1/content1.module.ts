import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Content1 } from './entity/content1';  
import { Content1Service } from './content1.service';
import { Content1Controller } from './content1.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Content1])],  
  providers: [Content1Service],
  controllers: [Content1Controller],
  exports: [Content1Service],
})
export class Content1Module {}
