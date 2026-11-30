"use server";

import { findTicketsByUserId, findNameByUserId } from "@/core/services/user.service";

export async function getTicketsByUserId(userId: string) {
    return findTicketsByUserId(userId);
}

export async function getNameByUserId(userId: string) {
    return findNameByUserId(userId);
}