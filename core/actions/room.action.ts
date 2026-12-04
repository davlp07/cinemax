"use server"

import { auth } from "@/auth";
import { findRoomsbyCinemaId } from "../services/room.service";
import { findCinemaByOwnerId } from "../services/cinema.service";

export async function getRoomsByCinemaId(cinemaId: string) {
    const session = await auth();
    const ownerId = session?.user?.id;

    if (!ownerId) {
        throw new Error("Usuário não autenticado.");
    }

    if (session.user.role !== "CINEMA_ADMIN") {
        throw new Error("Acesso não autorizado.");
    }

    if (!cinemaId.trim()) {
        throw new Error("ID do cinema inválido.");
    }

    const cinema = await findCinemaByOwnerId(ownerId, cinemaId);
    if (!cinema) {
        throw new Error("Cinema não encontrado ou sem acesso.");
    }

    return findRoomsbyCinemaId(cinema.id);
}