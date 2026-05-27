
import { IsString, IsNotEmpty, IsPhoneNumber } from 'class-validator';

export class CreateGuestDto {
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @IsString()
  @IsNotEmpty()
  identityNumber: string; // NIK atau Paspor

  @IsString()
  @IsNotEmpty()
  phone: string;
}