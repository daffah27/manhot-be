import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async create(createBookingDto: CreateBookingDto) {
    // 1. Simpan booking
    const booking = await this.prisma.booking.create({
      data: {
        ...createBookingDto,
        checkIn: new Date(createBookingDto.checkIn),
        checkOut: new Date(createBookingDto.checkOut),
      },
    });

    // 2. Update status kamar menjadi BOOKED
    await this.prisma.room.update({
      where: { id: createBookingDto.roomId },
      data: { status: 'BOOKED' },
    });

    return booking;
  }

  findAll() {
    return this.prisma.booking.findMany({
      include: { room: true, guest: true }, // Menampilkan data detail kamar & tamu
    });
  }

  async remove(id: string) {
    const booking = await this.prisma.booking.findUnique({ where: { id } });
    
    // Kembalikan status kamar ke AVAILABLE jika booking dihapus
    await this.prisma.room.update({
      where: { id: booking?.roomId },
      data: { status: 'AVAILABLE' },
    });

    return this.prisma.booking.delete({ where: { id } });
  }
}