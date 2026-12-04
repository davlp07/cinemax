import { ACTIVE_CINEMA_COOKIE } from "@/core/services/cinema.service"
import { cookies } from "next/headers"
import { getRoomsByCinemaId } from "@/core/actions/room.action"
import Link from "next/link";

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
                    <span className="self-start rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-sm font-medium text-slate-300 sm:self-auto">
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
                                <article className="group h-full rounded-xl border border-slate-700 bg-slate-800 p-5 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:border-yellow-500 hover:shadow-lg">
                                    <div className="border-l-2 border-red-500/60 pl-3">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-yellow-400">
                                            Sala
                                        </p>
                                        <h3 className="mt-1 break-words text-lg font-semibold text-slate-50">
                                            {room.name}
                                        </h3>
                                    </div>
                                    <div className="mt-5 border-t border-slate-700 pt-4">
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
                <div className="rounded-xl border border-red-500/40 bg-slate-800 px-5 py-8 text-center shadow-md sm:px-8">
                    <h3 className="text-lg font-semibold text-slate-50">
                        Nenhuma sala cadastrada
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-400">
                        Cadastre a primeira sala para começar a organizar as sessões deste cinema.
                    </p>
                    <Link
                        href="/cinema/rooms/create"
                        className="mt-5 inline-flex rounded-md border border-yellow-400/50 bg-yellow-400/10 px-4 py-2 font-semibold text-yellow-400 transition-all duration-200 hover:-translate-y-0.5 hover:border-yellow-300 hover:bg-yellow-400 hover:text-slate-900 hover:shadow-lg hover:shadow-yellow-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
                    >
                        Cadastrar sala
                    </Link>
                </div>
            )}
        </section>
    )
}