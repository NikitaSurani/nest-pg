import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { UserCoreModule } from 'src/core/user-core/user-core.module';
import { UserAlbumCoreModule } from 'src/core/user-album-core/user-album-core.module';

@Module({
  imports: [UserCoreModule, UserAlbumCoreModule],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
