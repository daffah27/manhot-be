import { GuestsService } from './guests.service';
import { CreateGuestDto } from './dto/create-guest.dto';
import { UpdateGuestDto } from './dto/update-guest.dto';
export declare class GuestsController {
    private readonly guestsService;
    constructor(guestsService: GuestsService);
    create(createGuestDto: CreateGuestDto): import("../../generated/prisma/models").Prisma__GuestClient<{
        id: string;
        createdAt: Date;
        fullName: string;
        identityNumber: string;
        phone: string;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: import("../../generated/prisma/internal/prismaNamespace").GlobalOmitConfig;
    }>;
    findAll(): import("../../generated/prisma/internal/prismaNamespace").PrismaPromise<{
        id: string;
        createdAt: Date;
        fullName: string;
        identityNumber: string;
        phone: string;
    }[]>;
    findOne(id: string): import("../../generated/prisma/models").Prisma__GuestClient<{
        id: string;
        createdAt: Date;
        fullName: string;
        identityNumber: string;
        phone: string;
    }, null, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: import("../../generated/prisma/internal/prismaNamespace").GlobalOmitConfig;
    }>;
    update(id: string, updateGuestDto: UpdateGuestDto): import("../../generated/prisma/models").Prisma__GuestClient<{
        id: string;
        createdAt: Date;
        fullName: string;
        identityNumber: string;
        phone: string;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: import("../../generated/prisma/internal/prismaNamespace").GlobalOmitConfig;
    }>;
    remove(id: string): import("../../generated/prisma/models").Prisma__GuestClient<{
        id: string;
        createdAt: Date;
        fullName: string;
        identityNumber: string;
        phone: string;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: import("../../generated/prisma/internal/prismaNamespace").GlobalOmitConfig;
    }>;
}
