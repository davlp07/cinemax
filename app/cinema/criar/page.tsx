"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { StateUF } from "@/app/generated/prisma/enums";
import toast from "react-hot-toast";

import { getNameByUserId } from "@/core/actions/user.action";
import { registerCinemaForCurrentUser } from "@/core/actions/cinema.action";

import CinemaForm from "@/components/cinema/CinemaForm";

export default function CreateCinemaPage() {
    const session = useSession();
    const userId = session.data?.user?.id ?? null;

    const [ownerName, setOwnerName] = useState("");
    const [isFixedOwnerName, setIsFixedOwnerName] = useState(false);
    const [cinemaName, setCinemaName] = useState("");
    const [cnpj, setCnpj] = useState("");
    const [address, setAddress] = useState("");
    const [city, setCity] = useState("");
    const [state, setState] = useState<StateUF>(StateUF.SP);

    const [loading, setLoading] = useState(true);
    const [creationLoading, setCreationLoading] = useState(false);

    const router = useRouter();

    useEffect(() => {
        if (userId) {
            getNameByUserId(userId).then((name) => {
                setOwnerName(name || "");
                setIsFixedOwnerName(!!name);
                setLoading(false);
            });
        }   
    }, [userId]);

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setCreationLoading(true);

        try {
            await registerCinemaForCurrentUser(cinemaName, cnpj, address, city, state);
            toast.success("Cinema criado com sucesso!");
            router.push("/cinema");
        } catch (error) {
            console.error("Error creating cinema:", error);
            const message = error instanceof Error ? error.message : "Ocorreu um erro inesperado.";
            toast.error(message, {
                duration: 4000,
                style: {
                    background: "#1e293b",
                    border: "1px solid #ef4444",
                    borderRadius: "0.75rem",
                    boxShadow: "0 10px 25px rgb(0 0 0 / 0.25)",
                    color: "#f1f5f9",
                    padding: "1rem",
                },
                iconTheme: {
                    primary: "#f87171",
                    secondary: "#1e293b",
                },
            });
        } finally {
            setCreationLoading(false);
        }
    };

    return (
        <div className="flex min-h-[calc(100dvh-5rem)] flex-col items-center justify-center gap-6 bg-[var(--background)] p-4">
            {ownerName ? (
                <div className="flex w-full max-w-2xl flex-col gap-5 rounded-lg bg-[var(--surface)] p-6 sm:p-8">
                    <h1 className="text-center text-2xl font-bold text-slate-50 sm:text-3xl">Criar novo cinema</h1>
                    <p className="mx-auto max-w-lg text-center text-sm leading-6 text-slate-300 mb-4 sm:text-base">
                        Preencha as informações abaixo para criar um novo cinema. Após a criação, você poderá gerenciar salas, filmes e sessões.
                    </p>
                    <form className="w-full" onSubmit={handleSubmit}>
                        <CinemaForm props={{ ownerName, setOwnerName, isFixedOwnerName , cinemaName, setCinemaName, cnpj, setCnpj, address, setAddress, city, setCity, state, setState }} />
                        <button
                            type="submit"
                            className="w-full cursor-pointer mt-8 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={creationLoading}
                        >
                            {creationLoading ? "Criando Cinema..." : "Criar Cinema"}
                        </button>
                    </form>
                </div>
            ) : loading ? (
                <div className="flex w-full max-w-2xl flex-col gap-3 rounded-lg bg-[var(--surface)] p-6 sm:p-8">
                    <h1 className="text-center text-2xl font-bold text-slate-50">Buscando usuário...</h1>
                </div>
            ) : (
                <div className="flex w-full max-w-2xl flex-col gap-3 rounded-lg bg-[var(--surface)] p-6 sm:p-8">
                    <h1 className="text-center text-2xl font-bold text-slate-50">Usuário não encontrado</h1>
                    <p className="text-center text-slate-300">Por favor, faça login para criar um cinema.</p>
                </div>
            )}
        </div>
    )
}