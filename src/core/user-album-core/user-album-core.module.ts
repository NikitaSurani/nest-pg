import { Module } from '@nestjs/common';
import { PrismaService } from '../../shared/modules/prisma/prisma.service';
import { UserAlbumCoreService } from './user-album-core.service';

@Module({
  providers: [UserAlbumCoreService, PrismaService],
  exports: [UserAlbumCoreService],
})
export class UserAlbumCoreModule {}
