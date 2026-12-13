
// @ts-ignore NestJS is provided by the backend workspace; not by this frontend package.
import { Module } from '@nestjs/common';
// @ts-ignore TypeORM is provided by the backend workspace; not by this frontend package.
import { TypeOrmModule } from '@nestjs/typeorm';

import { User } from '../entities/user.entity';
import { UserService } from './users.service';
import { UserController } from './users.controller';
import { RolesGuard } from '../common/roles.guard';
import { JwtAuthGuard } from '../common/jwt-auth.guard';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [UserController],
  providers: [UserService, RolesGuard, JwtAuthGuard],
})
export class UsersModule {}
