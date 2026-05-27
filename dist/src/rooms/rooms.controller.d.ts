import { RoomsService } from './rooms.service';
import { CreateRoomDto } from './dto/create-room.dto';
import { UpdateRoomDto } from './dto/update-room.dto';
export declare class RoomsController {
    private readonly roomsService;
    constructor(roomsService: RoomsService);
    create(createRoomDto: CreateRoomDto): import("../../generated/prisma/models").Prisma__RoomClient<{
        type: string;
        id: string;
        roomNumber: string;
        pricePerNight: number;
        status: string;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: import("../../generated/prisma/internal/prismaNamespace").GlobalOmitConfig;
    }>;
    findAll(): import("../../generated/prisma/internal/prismaNamespace").PrismaPromise<{
        type: string;
        id: string;
        roomNumber: string;
        pricePerNight: number;
        status: string;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: string): import("../../generated/prisma/models").Prisma__RoomClient<{
        type: string;
        id: string;
        roomNumber: string;
        pricePerNight: number;
        status: string;
        createdAt: Date;
        updatedAt: Date;
    }, null, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: import("../../generated/prisma/internal/prismaNamespace").GlobalOmitConfig;
    }>;
    update(id: string, updateRoomDto: UpdateRoomDto): import("../../generated/prisma/models").Prisma__RoomClient<{
        type: string;
        id: string;
        roomNumber: string;
        pricePerNight: number;
        status: string;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: import("../../generated/prisma/internal/prismaNamespace").GlobalOmitConfig;
    }>;
    remove(id: string): import("../../generated/prisma/models").Prisma__RoomClient<{
        type: string;
        id: string;
        roomNumber: string;
        pricePerNight: number;
        status: string;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: import("../../generated/prisma/internal/prismaNamespace").GlobalOmitConfig;
    }>;
}
