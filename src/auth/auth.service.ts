import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, private jwtService: JwtService) {}

  async login(username: string, pass: string) {
    // Cari user di database
    const user = await this.prisma.user.findUnique({ where: { username } });
    if (!user || user.password !== pass) { // Pastikan di real-case gunakan bcrypt!
      throw new UnauthorizedException('Username atau password salah');
    }
    
    // Buat token
    const payload = { sub: user.id, username: user.username };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  async logout() {
  
    return { message: 'Logout berhasil' };
  }
}