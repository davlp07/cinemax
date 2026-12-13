import { auth } from "@/auth";
import { ACTIVE_CINEMA_COOKIE, findCinemasByOwnerId } from "@/core/services/cinema.service";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function CinemaSelector() {
    const session = await auth();
    const ownerId = session?.user?.id;

    if (!ownerId || session.user.role !== "CINEMA_ADMIN") {
        redirect("/cinema/login");
    }

    const cinemas = await findCinemasByOwnerId(ownerId);
    const activeCinemaId = (await cookies()).get(ACTIVE_CINEMA_COOKIE)?.value;

    if (cinemas.length > 0 && !cinemas.some((cinema) => cinema.id === activeCinemaId)) {
        redirect("/api/cinema/active?returnTo=%2Fcinema");
    }

    const currentCinema = cinemas.find((cinema) => cinema.id === activeCinemaId);

    if (!currentCinema) {
        return <p>Nenhum cinema está vinculado a esta conta.</p>;
    }

    return (
        <section className="mb-6 flex w-full max-w-3xl flex-col gap-4 rounded-2xl border border-white/10 bg-[var(--surface)] p-5 shadow-lg sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
                <h1 className="text-xs font-bold uppercase tracking-[0.18em] text-yellow-400">
                    Cinema atual
                </h1>
                <div className="mt-2 border-l-2 border-amber-400/60 pl-3">
                    <h2 className="text-lg font-semibold text-slate-50">{currentCinema.name}</h2>
                    <p className="mt-1 text-sm text-slate-300">{currentCinema.address.length <= 40
                    ? currentCinema.address
                    : `${currentCinema.address.substring(0, 40)}...` }</p>
                    <p className="text-sm text-slate-400">{currentCinema.city} - {currentCinema.state}</p>
                </div>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                    href="/cinema/selecionar"
                    className="shrink-0 self-start rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 sm:self-center"
                >
                    Trocar de cinema
                </Link>
                <Link
                    href="/cinema/criar"
                    className="shrink-0 self-start rounded-lg bg-amber-400 px-4 py-2 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:self-center"
                >
                    Criar novo cinema
                </Link>
            </div>
        </section>
    );
}