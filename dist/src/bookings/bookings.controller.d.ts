import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
export declare class BookingsController {
    private readonly bookingsService;
    constructor(bookingsService: BookingsService);
    create(createBookingDto: CreateBookingDto): Promise<{
        id: string;
        status: string;
        createdAt: Date;
        updatedAt: Date;
        roomId: string;
        guestId: string;
        checkIn: Date;
        checkOut: Date;
        totalPrice: number;
    }>;
    findAll(): import("../../generated/prisma/internal/prismaNamespace").PrismaPromise<({
        room: {
            id: string;
            roomNumber: string;
            type: string;
            pricePerNight: number;
            status: string;
            createdAt: Date;
            updatedAt: Date;
        };
        guest: {
            id: string;
            createdAt: Date;
            fullName: string;
            identityNumber: string;
            phone: string;
        };
    } & {
        id: string;
        status: string;
        createdAt: Date;
        updatedAt: Date;
        roomId: string;
        guestId: string;
        checkIn: Date;
        checkOut: Date;
        totalPrice: number;
    })[]>;
    remove(id: string): Promise<{
        id: string;
        status: string;
        createdAt: Date;
        updatedAt: Date;
        roomId: string;
        guestId: string;
        checkIn: Date;
        checkOut: Date;
        totalPrice: number;
    }>;
}
