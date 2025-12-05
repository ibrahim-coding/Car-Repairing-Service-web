import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ScheduleApointmentService } from './schedule-apointment.service';
import { CreateScheduleApointmentDto } from './dto/create-schedule-apointment.dto';
import { UpdateScheduleApointmentDto } from './dto/update-schedule-apointment.dto';

@Controller('schedule-apointment')
export class ScheduleApointmentController {
  constructor(private readonly scheduleApointmentService: ScheduleApointmentService) {}

  @Post()
  create(@Body() createScheduleApointmentDto: CreateScheduleApointmentDto) {
    return this.scheduleApointmentService.create(createScheduleApointmentDto);
  }

  @Get()
  findAll() {
    return this.scheduleApointmentService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.scheduleApointmentService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateScheduleApointmentDto: UpdateScheduleApointmentDto) {
    return this.scheduleApointmentService.update(+id, updateScheduleApointmentDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.scheduleApointmentService.remove(+id);
  }
}
