import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsOptional, IsString, MinLength } from 'class-validator';

export enum UserStatus {
  ENABLED = 'ENABLED',
  DISABLED = 'DISABLED',
}

export class CreateUserDto {
  @ApiProperty({ required: true })
  @IsString()
  @MinLength(2)
  name: string = '';

  @ApiProperty({ required: true })
  @IsEmail()
  email: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsEnum(UserStatus)
  status?: UserStatus;
}
