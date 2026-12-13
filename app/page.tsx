import Link from "next/link";
import {
  LuArrowRight,
  LuBuilding2,
  LuClapperboard,
  LuTicket,
  LuUserRound,
} from "react-icons/lu";

const features = [
  {
    title: "Consulte a programação",
    description: "Encontre sessões por cinema, cidade e horário.",
    icon: LuClapperboard,
  },
  {
    title: "Acompanhe seus ingressos",
    description: "Tenha seus ingressos e sessões em um só lugar.",
    icon: LuTicket,
  },
  {
    title: "Organize seu cinema",
    description: "Gerencie salas, filmes e sessões com facilidade.",
    icon: LuBuilding2,
  },
];

const accessOptions = [
  {
    href: "/cliente/login",
    action: "Acessar como cliente",
    icon: LuUserRound,
  },
  {
    href: "/cinema/login",
    action: "Acessar como cinema",
    icon: LuBuilding2,
  },
];

const ticketSeatPlaceholders = Array.from({ length: 32 }, (_, index) => index);

export default function Home() {
  return (
    <div className="home-page mx-auto grid min-h-[calc(100svh-5rem)] w-full max-w-6xl grid-cols-1 items-center gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:px-4 lg:py-6">
      <section className="max-w-2xl">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-red-500" />
          Seja cliente ou cinema, o Cinemax é para você.
        </p>

        <h1 className="max-w-xl text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
          O Cinema,
          <br />
          <span className="text-amber-400">em um só lugar.</span>
        </h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
          Encontre sessões para assistir ou organize a programação do seu cinema
          com o Cinemax.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {accessOptions.map((option) => {
            const Icon = option.icon;

            return (
              <Link
                key={option.href}
                href={option.href}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/10 bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-amber-400/50 hover:bg-[#1c1c1f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
              >
                <Icon aria-hidden="true" className="h-4 w-4 text-amber-400" />
                {option.action}
                <LuArrowRight aria-hidden="true" className="h-4 w-4 text-amber-400" />
              </Link>
            );
          })}
        </div>

        <ul className="mt-8 grid grid-cols-1 gap-3 border-t border-white/10 pt-6">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <li key={feature.title} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-amber-400">
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </span>
                <span>
                  <h2 className="text-sm font-semibold text-slate-100">{feature.title}</h2>
                  <p className="mt-0.5 text-xs leading-5 text-slate-400">
                    {feature.description}
                  </p>
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <div aria-hidden="true" className="mx-auto w-full max-w-sm">
        <div className="rounded-3xl border border-white/10 bg-[var(--surface)] p-3 shadow-2xl shadow-black/40 sm:p-4">
          <div className="aspect-[1.35/1] rounded-2xl border border-white/[0.06] bg-[radial-gradient(ellipse_at_55%_35%,rgba(245,158,11,0.16),transparent_55%),linear-gradient(145deg,#302018,#19191b_68%)]" />

          <div className="mx-auto mt-5 w-[86%]">
            <div className="h-px bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />
            <div className="mx-auto mt-2 h-0.5 w-2/3 rounded-full bg-amber-400/20" />
            <div className="mt-4 grid grid-cols-8 gap-1.5">
              {ticketSeatPlaceholders.map((seat) => (
                <span
                  key={seat}
                  className="aspect-square rounded-[4px] border border-white/[0.08] bg-white/[0.04]"
                />
              ))}
            </div>
          </div>

          <div className="mt-5 flex items-end justify-between border-t border-white/[0.07] pt-4">
            <div className="space-y-2">
              <span className="block h-2 w-20 rounded bg-white/10" />
              <span className="block h-2 w-32 rounded bg-white/[0.06]" />
              <span className="block h-2 w-24 rounded bg-white/[0.06]" />
            </div>
            <span className="h-14 w-14 rounded-lg border border-white/10 bg-white/[0.04]" />
          </div>
        </div>
      </div>
    </div>
  );
}
