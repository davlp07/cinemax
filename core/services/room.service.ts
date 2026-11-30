import prisma from "@/lib/prisma";

export async function findRoomsbyCinemaId(cinemaId: string) {
    return await prisma.room.findMany({
        where: {
            cinema_id: cinemaId
        }
    });
}