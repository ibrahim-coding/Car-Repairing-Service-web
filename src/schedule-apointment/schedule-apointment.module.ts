import { Module } from '@nestjs/common';
import { ScheduleApointmentService } from './schedule-apointment.service';
import { ScheduleApointmentController } from './schedule-apointment.controller';

@Module({
  controllers: [ScheduleApointmentController],
  providers: [ScheduleApointmentService],
})
export class ScheduleApointmentModule {}
