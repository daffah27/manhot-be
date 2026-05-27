
import { IsString, IsNotEmpty, IsDateString, IsNumber } from 'class-validator';

export class CreateBookingDto {
  @IsString()
  @IsNotEmpty()
  roomId: string;

  @IsString()
  @IsNotEmpty()
  guestId: string;

  @IsDateString()
  @IsNotEmpty()
  checkIn: string; // Format ISO: YYYY-MM-DD

  @IsDateString()
  @IsNotEmpty()
  checkOut: string;

  @IsNumber()
  @IsNotEmpty()
  totalPrice: number;
}