import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { PositionsService } from './positions.service';

// Controller to handle HTTP requests for /positions route
@Controller('positions')
export class PositionsController {
  constructor(private readonly positionsService: PositionsService) {}

  // GET /positions - get all positions
  @Get()
  findAll() {
    return this.positionsService.findAll();
  }

  // GET /positions/:id - get position by id
  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.positionsService.findOne(Number(id));
  }

  // POST /positions - create a new position
  // The body contains position_code and position_name only
  @Post()
  create(@Body() data: any) {
    return this.positionsService.create(data);
  }

  // PUT /positions/:id - update position data
  // Returns a message confirming update success
  @Put(':id')
  update(@Param('id') id: number, @Body() data: any) {
    return this.positionsService.update(Number(id), data);
  }

  // DELETE /positions/:id - delete position by id
  // Returns a message confirming deletion success
  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.positionsService.remove(Number(id));
  }
}
