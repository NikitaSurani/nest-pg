import { Injectable } from '@nestjs/common';
import { Prisma, UserAlbum } from '@prisma/client';
import { PrismaBaseRepository } from '../../shared/libs/prisma-base.repository';
import { UserAlbumMessages } from 'src/shared/keys/user.keys';
import { PrismaService } from '../../shared/modules/prisma/prisma.service';
import { UserAlbumCorePaginateDto } from './dto/user-album-core.dto';

@Injectable()
export class UserAlbumCoreService extends PrismaBaseRepository<
  UserAlbum,
  UserAlbumCorePaginateDto,
  Prisma.UserAlbumCreateArgs,
  Prisma.UserAlbumCreateManyArgs,
  Prisma.UserAlbumUpdateArgs,
  Prisma.UserAlbumUpdateManyArgs,
  Prisma.UserAlbumFindUniqueArgs,
  Prisma.UserAlbumFindFirstArgs,
  Prisma.UserAlbumFindManyArgs,
  Prisma.UserAlbumDeleteArgs,
  Prisma.UserAlbumDeleteManyArgs,
  Prisma.UserAlbumCountArgs
> {
  constructor(public prisma: PrismaService) {
    super(prisma.userAlbum, {
      NOT_FOUND: UserAlbumMessages.NOT_FOUND,
      DELETED: UserAlbumMessages.DELETED,
    });
  }
}
