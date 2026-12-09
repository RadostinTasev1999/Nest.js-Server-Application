import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { HeaderService } from './header.service.js';
import { CreateHeaderDto } from './dto/create-header.dto.js';
import { UpdateHeaderDto } from './dto/update-header.dto.js';

@Controller('header')
export class HeaderController {
  constructor(private readonly headerService: HeaderService) {}

  @Post()
  create(@Body() createHeaderDto: CreateHeaderDto) {
    return this.headerService.create(createHeaderDto);
  }

  @Get() // localhost:3000/header
  getHeaderData() {
    return this.headerService.getHeaderData()
  }
  

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.headerService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateHeaderDto: UpdateHeaderDto) {
    return this.headerService.update(+id, updateHeaderDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.headerService.remove(+id);
  }
}
