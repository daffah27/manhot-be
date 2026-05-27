"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let BookingsService = class BookingsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createBookingDto) {
        const booking = await this.prisma.booking.create({
            data: Object.assign(Object.assign({}, createBookingDto), { checkIn: new Date(createBookingDto.checkIn), checkOut: new Date(createBookingDto.checkOut) }),
        });
        await this.prisma.room.update({
            where: { id: createBookingDto.roomId },
            data: { status: 'BOOKED' },
        });
        return booking;
    }
    findAll() {
        return this.prisma.booking.findMany({
            include: { room: true, guest: true },
        });
    }
    async remove(id) {
        const booking = await this.prisma.booking.findUnique({ where: { id } });
        await this.prisma.room.update({
            where: { id: booking === null || booking === void 0 ? void 0 : booking.roomId },
            data: { status: 'AVAILABLE' },
        });
        return this.prisma.booking.delete({ where: { id } });
    }
};
exports.BookingsService = BookingsService;
exports.BookingsService = BookingsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BookingsService);
//# sourceMappingURL=bookings.service.js.map