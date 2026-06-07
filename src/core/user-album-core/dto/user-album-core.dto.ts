import { ApiProperty } from '@nestjs/swagger';
import { UserAlbum } from '@prisma/client';
import { IsArray } from 'class-validator';
import { CorePaginateDto } from '../../../core/base-query-core/dto';

export class UserAlbumCorePaginateDto extends CorePaginateDto {
  @ApiProperty({ required: true })
  @IsArray()
  list?: UserAlbum[];
}
