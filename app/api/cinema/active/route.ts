import { auth } from "@/auth";
import {
    ACTIVE_CINEMA_COOKIE,
    findCinemasByOwnerId,
} from "@/core/services/cinema.service";
import { NextRequest, NextResponse } from "next/server";

const returnPaths = ["/cinema", "/cinema/meucinema"];

export async function GET(request: NextRequest) {
    const session = await auth();
    const ownerId = session?.user?.id;

    if (!ownerId || session.user.role !== "CINEMA_ADMIN") {
        return NextResponse.redirect(new URL("/cinema/login", request.url));
    }

    const cinemas = await findCinemasByOwnerId(ownerId);

    if (cinemas.length === 0) {
        return NextResponse.redirect(new URL("/cinema/criar", request.url));
    }

    const currentCinemaId = request.cookies.get(ACTIVE_CINEMA_COOKIE)?.value;
    const activeCinema = cinemas.find((cinema) => cinema.id === currentCinemaId) ?? cinemas[0];
    const requestedReturnPath = request.nextUrl.searchParams.get("returnTo");
    const returnPath = returnPaths.find((path) => path === requestedReturnPath) ?? "/cinema";

    const response = NextResponse.redirect(new URL(returnPath, request.url));
    response.cookies.set(ACTIVE_CINEMA_COOKIE, activeCinema.id, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
    });

    return response;
}
