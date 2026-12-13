"use client";

import { useState } from "react";
import Link from "next/link";
import LocalSearch from "@/components/client/LocalSearch";
import { getCinemasByCity } from "@/core/actions/cinema.action";
import { GoArrowSwitch } from "react-icons/go";


const CINEMAS_PER_PAGE = 4;

function normalizeSearchText(value: string) {
    return value
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

export default function ClientCinemaSection() {
    const [foundCity, setFoundCity] = useState<string | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [cinemas, setCinemas] = useState<Array<{ id: string; name: string; address: string }>>([]);
    const [isNameQuery, setIsNameQuery] = useState(false);
    const [filterQuery, setFilterQuery] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);

    const normalizedfilterQuery = normalizeSearchText(filterQuery);
    const filteredCinemas = isNameQuery
        ? cinemas.filter((cinema) =>
              normalizeSearchText(cinema.name).includes(normalizedfilterQuery),
          )
        : cinemas.filter((cinema) =>
              normalizeSearchText(cinema.address).includes(normalizedfilterQuery),
          );

    const pageCount = Math.ceil(filteredCinemas.length / CINEMAS_PER_PAGE);
    const visibleCinemas = filteredCinemas.slice(
        (currentPage - 1) * CINEMAS_PER_PAGE,
        currentPage * CINEMAS_PER_PAGE,
    );
    const cinemaSlots = Array.from(
        { length: CINEMAS_PER_PAGE },
        (_, index) => visibleCinemas[index] ?? null,
    );

    const fetchCinemas = async (city: string) => {
        setIsLoading(true);
        try {
            const cinemasData = await getCinemasByCity(city);
            setCinemas(cinemasData);
        } catch {
            setErrorMessage("Erro ao buscar cinemas.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleCityFound = async (cityName: string) => {
        setFoundCity(cityName);
        setErrorMessage(null);
        setCinemas([]);
        setFilterQuery("");
        setCurrentPage(1);
        await fetchCinemas(cityName);
    };

    const handleSearchError = (error: string) => {
        setErrorMessage(error);
        setFoundCity(null);
        setCinemas([]);
        setFilterQuery("");
        setCurrentPage(1);
    };

    return (
        <section className="user-section w-full justify-start">
            <h1 className="mb-6 w-full text-center text-lg font-semibold text-slate-100">
                Encontre cinemas perto de você
            </h1>
            <div className="mx-auto -mt-2 mb-4 w-full max-w-5xl rounded-2xl border border-white/10 bg-[var(--surface)] p-4 shadow-lg">
                <div className={`grid grid-cols-1 gap-3 ${cinemas.length > 0 && !isLoading ? "md:grid-cols-5" : ""}`}>
                    <div className={`min-w-0 ${cinemas.length > 0 && !isLoading ? "md:col-span-2" : ""}`}>
                        <div className="mb-2 flex items-center justify-between gap-2">   
                            <label
                                htmlFor="cinema-city-search"
                                className="mb-1 block text-sm font-medium text-slate-100"
                            >
                                Cidade ou CEP
                            </label>
                        </div>
                        <LocalSearch
                            onCityFound={handleCityFound}
                            SearchError={handleSearchError}
                            foundCity={foundCity}
                        />
                    </div>
                    {cinemas.length > 0 && !isLoading && (
                        <div className="min-w-0 ml-4 md:col-span-3">
                            <div className="mb-1 flex items-center justify-between gap-2">
                                <label
                                    htmlFor="cinema-address-filter"
                                    className="text-sm font-medium text-slate-100"
                                >
                                    {isNameQuery ? "Buscando por nome" : "Buscando por endereço"}
                                </label>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsNameQuery(!isNameQuery);
                                        setFilterQuery("");
                                    }}
                                    className={`${filterQuery ? "hidden" : "inline-flex"} shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-amber-400/50 hover:bg-amber-400/10 hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400`}
                                >
                                    <span>
                                        {isNameQuery ? "Trocar para endereço" : "Trocar para nome"}
                                    </span>
                                    <GoArrowSwitch className="text-sm" aria-hidden="true" />
                                </button>
                                {normalizedfilterQuery && (
                                    <p className="text-xs text-slate-300" aria-live="polite">
                                        {filteredCinemas.length}{" "}
                                        {filteredCinemas.length === 1 ? "encontrado" : "encontrados"}
                                    </p>
                                )}
                            </div>
                            <div className="flex items-center gap-2">
                                <input
                                    id="cinema-address-filter"
                                    type="search"
                                    value={filterQuery}
                                    onChange={(event) => {
                                        setFilterQuery(event.target.value);
                                        setCurrentPage(1);
                                    }}
                                    placeholder={isNameQuery ? "Digite o nome do cinema" : "Digite o endereço do cinema"}
                                    className="min-w-0 flex-1 rounded-lg border border-white/10 bg-[var(--surface)] px-3 py-2 text-sm text-white outline-none transition placeholder:text-slate-400 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
                                />
                                {filterQuery && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setFilterQuery("");
                                            setCurrentPage(1);
                                        }}
                                        className="shrink-0 rounded-lg px-2 py-1.5 text-sm font-medium text-slate-400 transition hover:bg-white/[0.06] hover:text-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                                    >
                                        Limpar
                                    </button>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {errorMessage && (
                <p className="mt-3 text-center text-red-500">{errorMessage}</p>
            )}

            <div className="mt-4 w-full">
                {foundCity && (
                    <div className="text-center text-slate-300">
                        <h2 className="mb-8 text-xl font-bold">
                            Cinemas em                             <span className="text-amber-400">{foundCity}</span>
                        </h2>
                        {isLoading ? (
                            <p className="text-slate-500">Carregando...</p>
                        ) : filteredCinemas.length > 0 ? (
                            <>
                                <ul className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 text-left md:grid-cols-2 lg:grid-cols-3">
                                    {cinemaSlots.map((cinema, index) => (
                                        <li
                                            key={cinema?.id ?? `empty-slot-${index}`}
                                            aria-hidden={cinema ? undefined : true}
                                            className="min-h-40 w-full"
                                        >
                                            {cinema && (
                                                <div className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[var(--surface)] p-5 shadow-lg transition-colors hover:border-amber-400/40">
                                                    <div className="min-h-0 flex-1 overflow-hidden">
                                                        <h3 className="mb-2 break-words text-lg font-semibold text-slate-50">
                                                            {cinema.name}
                                                        </h3>
                                                        <p className="break-words text-sm leading-relaxed text-slate-400">
                                                            {cinema.address.slice(0, 40)}
                                                            {cinema.address.length > 40 ? "..." : ""}
                                                        </p>
                                                    </div>
                                                    <Link
                                                        href={`/cinema/${cinema.id}`}
                                                        className="mt-3 inline-flex shrink-0 items-center gap-1 font-semibold text-yellow-500 transition-colors duration-200 hover:text-yellow-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-400"
                                                    >
                                                        Ver detalhes{" "}
                                                        <span
                                                            className="inline-block text-sm transition-transform duration-200 group-hover:translate-x-1"
                                                            aria-hidden="true"
                                                        >
                                                            →
                                                        </span>
                                                    </Link>
                                                </div>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                                {pageCount > 1 && (
                                    <nav
                                        className="mt-4 flex items-center justify-center gap-2"
                                        aria-label="Paginação dos cinemas"
                                    >
                                        <button
                                            type="button"
                                            onClick={() => setCurrentPage((page) => page - 1)}
                                            disabled={currentPage === 1}
                                            className="cursor-pointer rounded-lg border border-slate-700 px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:border-yellow-500 hover:text-yellow-400 disabled:cursor-not-allowed disabled:opacity-40"
                                        >
                                            Anterior
                                        </button>
                                        <span className="px-2 text-sm text-slate-400" aria-live="polite">
                                            Página {currentPage} de {pageCount}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => setCurrentPage((page) => page + 1)}
                                            disabled={currentPage === pageCount}
                                            className="cursor-pointer rounded-lg border border-slate-700 px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:border-yellow-500 hover:text-yellow-400 disabled:cursor-not-allowed disabled:opacity-40"
                                        >
                                            Próxima
                                        </button>
                                    </nav>
                                )}
                            </>
                        ) : (
                            <p className="text-slate-500">
                                {normalizedfilterQuery
                                    ? `Nenhum cinema encontrado por ${isNameQuery ? "nome" : "endereço"}. Tente outro termo.`
                                    : "Nenhum cinema encontrado."}
                            </p>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
}
