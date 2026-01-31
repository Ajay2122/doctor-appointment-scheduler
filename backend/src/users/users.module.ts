import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { ListUsersGuard } from '../auth/guards/list-users.guard';

@Module({
  controllers: [UsersController],
  providers: [UsersService, ListUsersGuard],
  exports: [UsersService],
})
export class UsersModule {}

