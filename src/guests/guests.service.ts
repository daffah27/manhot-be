import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateGuestDto } from './dto/create-guest.dto';
import { UpdateGuestDto } from './dto/update-guest.dto';

@Injectable()
export class GuestsService {
  constructor(private prisma: PrismaService) {}

  create(createGuestDto: CreateGuestDto) {
    return this.prisma.guest.create({
      data: createGuestDto,
    });
  }

  findAll() {
    return this.prisma.guest.findMany();
  }

  findOne(id: string) {
    return this.prisma.guest.findUnique({
      where: { id },
    });
  }

  update(id: string, updateGuestDto: UpdateGuestDto) {
    return this.prisma.guest.update({
      where: { id },
      data: updateGuestDto,
    });
  }

  remove(id: string) {
    return this.prisma.guest.delete({
      where: { id },
    });
  }
}