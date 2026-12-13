import ClientCinemaSection from "@/components/client/ClientCinemaSection";
import ClientTicketsSection from "@/components/client/ClientTicketsSection";

export default function ClientePage() {
    return (
        <div className="mx-auto flex min-h-full w-full max-w-6xl flex-col items-center gap-8 px-5 py-8 sm:px-8">
            <ClientCinemaSection />
            <ClientTicketsSection />
            <section aria-labelledby="recommendations-heading" className="w-full max-w-5xl">
                <h2
                    id="recommendations-heading"
                    className="mb-4 text-lg font-semibold text-slate-100"
                >
                    Em cartaz / Recomendados
                </h2>
                <div
                    aria-hidden="true"
                    className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
                >
                    {Array.from({ length: 5 }, (_, index) => (
                        <div
                            key={index}
                            className="rounded-xl border border-white/10 bg-[var(--surface)] p-2"
                        >
                            <div className="aspect-[2/3] rounded-lg border border-white/[0.06] bg-[radial-gradient(ellipse_at_55%_30%,rgba(245,158,11,0.12),transparent_58%),linear-gradient(145deg,#292322,#171719_72%)]" />
                            <div className="mt-3 space-y-2 px-1 pb-1">
                                <span className="block h-2 w-3/4 rounded bg-white/10" />
                                <span className="block h-2 w-1/2 rounded bg-white/[0.06]" />
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
