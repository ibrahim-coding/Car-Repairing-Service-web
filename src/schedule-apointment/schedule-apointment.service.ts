import { Injectable } from '@nestjs/common';
import { CreateScheduleApointmentDto } from './dto/create-schedule-apointment.dto';
import { UpdateScheduleApointmentDto } from './dto/update-schedule-apointment.dto';

@Injectable()
export class ScheduleApointmentService {
  create(createScheduleApointmentDto: CreateScheduleApointmentDto) {
    return 'This action adds a new scheduleApointment';
  }

  findAll() {
    return `This action returns all scheduleApointment`;
  }

  findOne(id: number) {
    return `This action returns a #${id} scheduleApointment`;
  }

  update(id: number, updateScheduleApointmentDto: UpdateScheduleApointmentDto) {
    return `This action updates a #${id} scheduleApointment`;
  }

  remove(id: number) {
    return `This action removes a #${id} scheduleApointment`;
  }
}


