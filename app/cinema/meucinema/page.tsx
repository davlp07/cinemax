import { auth } from "@/auth";
import { ACTIVE_CINEMA_COOKIE, findCinemasByOwnerId } from "@/core/services/cinema.service";
import { getCinemaData } from "@/core/actions/cinema.action";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { FaEdit } from "react-icons/fa";


export default async function MeuCinemaPage() {
    const session = await auth();
    const ownerId = session?.user?.id;

    if (!ownerId || session.user.role !== "CINEMA_ADMIN") {
        redirect("/cinema/login");
    }

    const cinemas = await findCinemasByOwnerId(ownerId);
    if (cinemas.length === 0) {
        redirect("/cinema/criar");
    }

    const activeCinemaId = (await cookies()).get(ACTIVE_CINEMA_COOKIE)?.value;
    const activeCinema = cinemas.find((cinema) => cinema.id === activeCinemaId);
    if (!activeCinema) {
        redirect("/api/cinema/active?returnTo=%2Fcinema%2Fmeucinema");
    }

    const cinemaData = await getCinemaData(activeCinema.id) ?? null;

    return cinemaData ? (
        <section
            aria-labelledby="cinema-details-title"
            className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8"
        >
            <div className="overflow-hidden rounded-2xl border border-slate-700 bg-[var(--surface)] shadow-xl">
                <header className="flex flex-col gap-5 border-b border-slate-700 bg-[var(--surface)] px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-yellow-400">
                            Meu cinema
                        </p>
                        <h1 id="cinema-details-title" className="mt-2 text-2xl font-bold text-slate-50 sm:text-3xl">
                            {cinemaData.name}
                        </h1>
                        <p className="mt-2 text-sm text-slate-400">
                            Dados cadastrais do estabelecimento
                        </p>
                    </div>
                    <div>
                        <a
                            href={`/cinema/editar/${cinemaData.id}`}
                            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-yellow-500/20 px-4 py-2 text-sm font-semibold text-yellow-400 transition-colors hover:bg-yellow-500/30 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                        >
                            <FaEdit />
                            Editar informações
                        </a>
                    </div>
                </header>

                <dl className="grid gap-4 p-6 sm:grid-cols-2 sm:p-8">
                    <div className="rounded-xl border border-slate-700 bg-[var(--surface)] p-4 sm:col-span-2">
                        <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                            Endereço
                        </dt>
                        <dd className="mt-2 text-base font-medium text-slate-100">
                            {cinemaData.address}
                        </dd>
                    </div>

                    <div className="rounded-xl border border-slate-700 bg-[var(--surface)] p-4">
                        <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                            Cidade
                        </dt>
                        <dd className="mt-2 text-base font-medium text-slate-100">
                            {cinemaData.city}
                        </dd>
                    </div>

                    <div className="rounded-xl border border-slate-700 bg-[var(--surface)] p-4">
                        <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                            Estado
                        </dt>
                        <dd className="mt-2 text-base font-medium text-slate-100">
                            {cinemaData.state}
                        </dd>
                    </div>

                    <div className="rounded-xl border border-slate-700 bg-[var(--surface)] p-4 sm:col-span-2">
                        <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                            CNPJ
                        </dt>
                        <dd className="mt-2 font-mono text-base font-medium tracking-wide text-slate-100">
                            {cinemaData.cnpj}
                        </dd>
                    </div>
                </dl>
            </div>
        </section>
    ) : (
        <p className="mx-auto mt-8 w-full max-w-5xl rounded-xl border border-red-500/40 bg-[var(--surface)] p-6 text-slate-300">
            Cinema não encontrado.
        </p>
    );
}
