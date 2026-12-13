import { ACTIVE_CINEMA_COOKIE } from "@/core/services/cinema.service"
import { cookies } from "next/headers"
import { getRoomsByCinemaId } from "@/core/actions/room.action"
import Link from "next/link";
import { LuArmchair } from "react-icons/lu";

export default async function Rooms() {
    const cookieStore = await cookies();
    const cinemaId = cookieStore.get(ACTIVE_CINEMA_COOKIE)?.value;

    const rooms = cinemaId ? await getRoomsByCinemaId(cinemaId) : [];

    return (
        <section className="w-full max-w-6xl" aria-labelledby="rooms-heading">
            <header className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-yellow-400">
                        Gerenciamento
                    </p>
                    <h2 id="rooms-heading" className="mt-1 text-2xl font-bold text-slate-50">
                        Salas
                    </h2>
                    <p className="mt-1 text-sm text-slate-400">
                        Consulte a capacidade e a configuração das salas deste cinema.
                    </p>
                </div>
                {rooms.length > 0 && (
                    <span className="self-start rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm font-medium text-slate-300 sm:self-auto">
                        {rooms.length} {rooms.length === 1 ? "sala" : "salas"}
                    </span>
                )}
            </header>

            {rooms.length > 0 ? (
                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {rooms.map((room) => {
                        const capacity = room.rows_count * room.seats_per_row;

                        return (
                            <li key={room.id}>
                                <article className="group h-full rounded-2xl border border-white/10 bg-[var(--surface)] p-5 shadow-lg transition-colors hover:border-amber-400/40">
                                    <div className="border-l-2 border-amber-400/60 pl-3">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-yellow-400">
                                            Sala
                                        </p>
                                        <h3 className="mt-1 break-words text-lg font-semibold text-slate-50">
                                            {room.name}
                                        </h3>
                                    </div>
                                    <div className="mt-5 border-t border-white/10 pt-4">
                                        <p className="text-sm text-slate-400">Capacidade</p>
                                        <p className="mt-1 text-2xl font-bold text-slate-50">
                                            {capacity}
                                            <span className="ml-2 text-sm font-medium text-slate-400">
                                                {capacity === 1 ? "assento" : "assentos"}
                                            </span>
                                        </p>
                                        <p className="mt-2 text-sm text-slate-400">
                                            {room.rows_count} fileiras · {room.seats_per_row} assentos por fileira
                                        </p>
                                    </div>
                                </article>
                            </li>
                        );
                    })}
                </ul>
            ) : (
                <div className="rounded-2xl border border-white/10 bg-[var(--surface)] px-5 py-10 text-center shadow-lg sm:px-8">
                    <div
                        aria-hidden="true"
                        className="mx-auto mb-5 flex h-24 w-32 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/[0.03] text-amber-400/70"
                    >
                        <LuArmchair className="h-12 w-12" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-50">
                        Nenhuma sala cadastrada
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-400">
                        Cadastre a primeira sala para começar a organizar as sessões deste cinema.
                    </p>
                    <Link
                        href="/cinema/rooms/create"
                        className="mt-5 inline-flex rounded-lg bg-amber-400 px-4 py-2 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                    >
                        Cadastrar sala
                    </Link>
                </div>
            )}
        </section>
    )
}