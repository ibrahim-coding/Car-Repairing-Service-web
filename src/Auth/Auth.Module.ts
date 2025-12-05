import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './Auth.service';

@Module({
  imports: [JwtModule],
  providers: [AuthService],
})
export class AuthModule {}
