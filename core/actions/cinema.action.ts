"use server"

import z from "zod";
import { StateUF } from "@/app/generated/prisma/enums";
import {
    ACTIVE_CINEMA_COOKIE,
    createCinema,
    findCinemaByOwnerId,
    findCinemasByCity,
    findCinemasByOwnerId,
    createCinemaForOwner,
    findCinemaDataById
} from "../services/cinema.service";
import { cnpjValidator } from "@/utils/validators";
import { revalidatePath } from "next/cache";
import { auth, signIn } from "@/auth";
import { AuthError } from "next-auth";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { findUserByEmail } from "../services/login.service";

/* Owner Login */
const loginSchema = z.object({
    email: z.email({ message: "Email inválido" }),
    password: z.string().min(6, { message: "A senha deve ter pelo menos 6 caracteres" }),
});

export async function ownerLogin(email: string, password: string) {
    const validatedData = loginSchema.parse({ email, password });

    try {
        await signIn("credentials", {
            email: validatedData.email,
            password: validatedData.password,
            redirect: false,
        });
    } catch (error) {
        if (error instanceof AuthError) {
            throw new Error("Acesso negado. Verifique suas credenciais.");
        }
        throw error;
    }

    const user = await findUserByEmail(validatedData.email);
    if (!user) {
        throw new Error("Não foi possível carregar os dados da conta.");
    }

    if (user.role === "CINEMA_ADMIN") {
        const firstCinema = (await findCinemasByOwnerId(user.id))[0];
        const cookieStore = await cookies();

        if (firstCinema) {
            cookieStore.set(ACTIVE_CINEMA_COOKIE, firstCinema.id, {
                httpOnly: true,
                sameSite: "lax",
                secure: process.env.NODE_ENV === "production",
                path: "/",
            });
        } else {
            cookieStore.delete(ACTIVE_CINEMA_COOKIE);
        }
    }

    revalidatePath("/cinema");
    return { success: true };
}

export async function selectCinema(formData: FormData) {
    const session = await auth();
    const ownerId = session?.user?.id;

    if (!ownerId || session.user.role !== "CINEMA_ADMIN") {
        throw new Error("É necessário estar autenticado como administrador de cinema.");
    }

    const cinemaId = formData.get("cinemaId");
    if (typeof cinemaId !== "string" || !cinemaId) {
        throw new Error("Cinema inválido.");
    }

    const cinema = await findCinemaByOwnerId(ownerId, cinemaId);
    if (!cinema) {
        throw new Error("Cinema não encontrado para o usuário.");
    }

    const cookieStore = await cookies();
    cookieStore.set(ACTIVE_CINEMA_COOKIE, cinema.id, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
    });

    redirect("/cinema");
}

/* Cinema Register */
const cinemaSchema = z.object({
    ownerName: z.string().min(2).max(100),
    cinemaName: z.string().min(2).max(100),
    cnpj: z.string().refine(cnpjValidator, { message: "CNPJ inválido" }),
    address: z.string().min(2).max(200),
    city: z.string().trim().min(2).max(100),
    state: z.enum(StateUF),
    email: z.email(),
    password: z.string().min(6),
});

function normalizeCityName(city: string) {
    return city
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim()
        .replace(/\s+/g, " ")
        .toLowerCase();
}

async function getOfficialCityName(city: string, state: StateUF) {
    let response: Response;

    try {
        response = await fetch(
            `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${state}/municipios`,
            { signal: AbortSignal.timeout(8000) },
        );
    } catch (error) {
        throw new Error("Não foi possível consultar os municípios no IBGE. Tente novamente.", { cause: error });
    }

    if (!response.ok) {
        throw new Error("O serviço do IBGE está indisponível. Tente novamente.");
    }

    let municipalities: unknown;
    try {
        municipalities = await response.json();
    } catch (error) {
        throw new Error("O IBGE retornou uma resposta inválida. Tente novamente.", { cause: error });
    }

    if (!Array.isArray(municipalities)) {
        throw new Error("O IBGE retornou uma resposta inválida. Tente novamente.");
    }

    const municipalityNames = municipalities.map((municipality: unknown) => {
        if (
            typeof municipality !== "object" ||
            municipality === null ||
            !("nome" in municipality) ||
            typeof municipality.nome !== "string"
        ) {
            throw new Error("O IBGE retornou uma resposta inválida. Tente novamente.");
        }

        return municipality.nome;
    });

    const officialCityName = municipalityNames.find(
        (name: string) => normalizeCityName(name) === normalizeCityName(city),
    );

    if (!officialCityName) {
        throw new Error(`A cidade "${city}" não foi encontrada no estado ${state}.`);
    }

    return officialCityName;
}

export async function getCinemasByCity(city: string) {
    return findCinemasByCity(city);
}

export async function registerCinema(ownerName: string, cinemaName: string, cnpj: string, address: string, city: string, state: StateUF, email: string, password: string) {
    try{
        const validatedData = cinemaSchema.parse({ ownerName, cinemaName, cnpj, address, city, state, email, password });
        const officialCityName = await getOfficialCityName(validatedData.city, validatedData.state);
        const cinema = await createCinema({ ...validatedData, city: officialCityName });
        return { success: true, cinema };
    } catch (error: unknown) {
        if (error instanceof z.ZodError) {
            throw new Error(error.issues.map((issue) => issue.message).join(" · "), { cause: error });
        }

        if (error instanceof Error) {
            throw new Error(error.message, { cause: error });
        }

        throw new Error("Não foi possível cadastrar o cinema.", { cause: error });
    }
}

export async function registerCinemaForCurrentUser(cinemaName: string, cnpj: string, address: string, city: string, state: StateUF) {
    
    const session = await auth();
    const ownerId = session?.user?.id;

    if (!ownerId || session.user.role !== "CINEMA_ADMIN") {
        throw new Error("É necessário estar autenticado como administrador de cinema.");
    }
    
    try {
        const validatedData = cinemaSchema.pick({ cinemaName: true, cnpj: true, address: true, city: true, state: true }).parse({ cinemaName, cnpj, address, city, state });
        const officialCityName = await getOfficialCityName(validatedData.city, validatedData.state);
        const cinema = await createCinemaForOwner(ownerId, { ...validatedData, city: officialCityName });

        const cookieStore = await cookies();
        cookieStore.set(ACTIVE_CINEMA_COOKIE, cinema.id, {
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
            path: "/",
        });

        revalidatePath("/cinema");
        return { success: true, cinema };
    } catch (error: unknown) {
        if (error instanceof z.ZodError) {
            throw new Error(error.issues.map((issue) => issue.message).join(" · "), { cause: error });
        }
        if (error instanceof Error) {
            throw new Error(error.message, { cause: error });
        }
        throw new Error("Não foi possível cadastrar o cinema.", { cause: error });
    }
}

export async function getCinemaData(cinemaId: string) {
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
        throw new Error("Cinema não encontrado para o usuário.");
    }

    return findCinemaDataById(cinema.id);
}