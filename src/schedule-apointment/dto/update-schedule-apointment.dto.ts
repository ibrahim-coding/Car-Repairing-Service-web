import { PartialType } from '@nestjs/mapped-types';
import { CreateScheduleApointmentDto } from './create-schedule-apointment.dto';

export class UpdateScheduleApointmentDto extends PartialType(CreateScheduleApointmentDto) {}
