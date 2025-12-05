import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { ScheduleApointmentModule } from './schedule-apointment/schedule-apointment.module';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [UsersModule, ScheduleApointmentModule,MongooseModule.forRoot("mongodb://localhost:27017/Mamas-web")],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
