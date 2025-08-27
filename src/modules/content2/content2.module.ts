// src/modules/content2/content2.module.ts

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Content2 } from './entity/content2.entity';
import { Content2Service } from './content2.service';
import { Content2Controller } from './content2.controller'; 

@Module({
  imports: [TypeOrmModule.forFeature([Content2])], 
  providers: [Content2Service],
  controllers: [Content2Controller],
  exports: [Content2Service], 
})
export class Content2Module {}
