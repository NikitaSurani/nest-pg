import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserCoreService } from 'src/core/user-core/user-core.service';
import { UserMessages } from 'src/shared/keys/user.keys';
import { BaseQueryCoreDto } from 'src/core/base-query-core/dto';
import { UserAlbumCoreService } from 'src/core/user-album-core/user-album-core.service';
import { CreateUserAlbumDto } from './dto/create-user-album.dto';

@Injectable()
export class UsersService {
  constructor(
    private readonly userCoreService: UserCoreService,
    private readonly userAlbumCoreService: UserAlbumCoreService,
  ) {}

  async create(createUserDto: CreateUserDto) {
    try {
      return await this.userCoreService.create({
        data: createUserDto,
      });
    } catch (error) {
      this.handleUniqueEmailError(error);
      throw error;
    }
  }

  findAll() {
    return this.userCoreService.findMany({
      where: { isDeleted: false },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const user = await this.userCoreService.findFirst({
      where: { id, isDeleted: false },
    });

    if (!user) {
      throw new NotFoundException(UserMessages.NOT_FOUND);
    }

    return user;
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    await this.findOne(id);

    try {
      return await this.userCoreService.update({
        where: { id },
        data: updateUserDto,
      });
    } catch (error) {
      this.handleUniqueEmailError(error);
      throw error;
    }
  }
  
  async userPaginateList(query: BaseQueryCoreDto) {
    const whereQuery = { isDeleted: false };
    return this.userCoreService.findPaginate(
      query,
      whereQuery,
    );
  }

  async createAlbum(id: string, createUserAlbumDto: CreateUserAlbumDto) {
    await this.findOne(id);

    return this.userAlbumCoreService.create({
      data: {
        ...createUserAlbumDto,
        userId: id,
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.userCoreService.update({
      where: { id },
      data: { isDeleted: true },
    });
  }

  private handleUniqueEmailError(error: unknown) {
    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === 'P2002'
    ) {
      throw new ConflictException('Email already exists');
    }
  }
}
