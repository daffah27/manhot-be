import { IsString, IsNumber, IsOptional } from 'class-validator';

export class CreateRoomDto {
  @IsString()
  roomNumber: string;

  @IsString()
  type: string;

  @IsNumber()
  pricePerNight: number;

  @IsOptional()
  @IsString()
  status?: string;
}