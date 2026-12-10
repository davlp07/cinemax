import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { findUserByEmail } from "./login.service"; 
import { StateUF } from "@/app/generated/prisma/enums";

export const ACTIVE_CINEMA_COOKIE = "activeCinemaId";

export async function findCinemaById(id: string) {
  return await prisma.cinema.findUnique({ where: { id } });
}

/* ----- Função usada para validar se o cinema existe e pertence ao proprietário ----- */
export async function findCinemaByOwnerId(ownerId: string, cinemaId: string) {
  return prisma.cinema.findFirst({
    where: { id: cinemaId, owner_id: ownerId },
    select: { id: true },
  });
}

export async function findCinemaDataById(id: string) {
  return await prisma.cinema.findUnique({
    where: { id },
    select: { id: true, name: true, cnpj: true, address: true, city: true, state: true },
  });
}

export async function findCinemasByOwnerId(ownerId: string) {
  return prisma.cinema.findMany({
    where: { owner_id: ownerId },
    orderBy: { id: "asc" },
    select: { id: true, name: true, address: true, city: true, state: true },
  });
}

export async function findCinemaByCNPJ(cnpj: string) {
  return await prisma.cinema.findUnique({ where: { cnpj } });
}

export async function findCinemasByCity(city: string) {
  return await prisma.cinema.findMany({
    where: { city },
    select: { id: true, name: true, address: true },
  });
}

export async function createCinema(cinemaData: {
  ownerName: string;
  cinemaName: string;
  cnpj: string;
  address: string;
  city: string;
  state: StateUF;
  email: string;
  password: string;
}) {
    const { ownerName, cinemaName, cnpj, address, city, state, email, password } = cinemaData;
    const existingCinema = await findCinemaByCNPJ(cnpj);
    if (existingCinema) {
        throw new Error("Cinema com CNPJ já cadastrado.");
    }

    const existingUser = await findUserByEmail(email);
    if (existingUser) {
        throw new Error("E-mail já está em uso por outro usuário.");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    return await prisma.user.create({
        data: { 
            name: ownerName, 
            email: email, 
            password_hash: hashedPassword,
            role: "CINEMA_ADMIN", 
            
            cinemas: {
                create: {
                    name: cinemaName,
                    cnpj: cnpj,
                    address: address,
                    city: city,
                    state: state
                }
            }
        },
        include: {
            cinemas: true 
        }
    });
}

export async function createCinemaForOwner(userId: string, cinemaData: {
  cinemaName: string;
  cnpj: string;
  address: string;
  city: string;
  state: StateUF;
}) {
    const { cinemaName, cnpj, address, city, state } = cinemaData;
    return prisma.cinema.create({
      data: {
        name: cinemaName,
        cnpj,
        address,
        city,
        state,
        owner: { connect: { id: userId } },
      },
  });
}