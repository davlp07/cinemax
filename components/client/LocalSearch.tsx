"use client";

import { useState } from 'react';

interface LocalSearchProps {
    onCityFound: (cityName: string) => void;
    SearchError?: (errorMessage: string) => void;
    foundCity?: string | null;
}

export default function LocalSearch({ onCityFound, SearchError, foundCity }: LocalSearchProps) {
    const [query, setQuery] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [isQueryUsed, setIsQueryUsed] = useState(false);

    const handleSearch = async () => {
        if (!query.trim()) return;
        
        setLoading(true);
        setError("");

        try {
            const isCep = query.replace(/\D/g, '').length === 8;

            if (isCep) {
                const cep = query.replace(/\D/g, '');
                const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
                const data = await res.json();
                
                if (data.erro) {
                    SearchError?.("CEP não encontrado.");
                } else {
                    onCityFound(data.localidade);
                    setQuery(data.localidade);
                }
            } else {
                const res = await fetch('https://servicodados.ibge.gov.br/api/v1/localidades/municipios');
                const cities = await res.json();
                
                // Normaliza o texto (remove acentos e deixa minúsculo) para evitar erros de digitação
                const normalizedQuery = query.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
                
                const foundCity = cities.find((c: { nome: string }) => {
                    const cityName = c.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
                    return cityName === normalizedQuery;
                });

                if (foundCity) {
                    onCityFound(foundCity.nome);
                    setQuery(foundCity.nome);
                } else {
                    SearchError?.("Cidade não encontrada. Verifique a ortografia.");
                }
            }
        } catch (err) {
            console.error(err);
            SearchError?.("Erro ao buscar a cidade. Tente novamente.");
        } finally {
            setLoading(false);
            setIsQueryUsed(true);
        }
    };

    return (
        <div className="flex min-w-0 items-center gap-2">
            <input
                id="cinema-city-search"
                type="text"
                placeholder="Digite o nome da cidade ou CEP"
                className="min-w-0 flex-1 rounded-lg border border-white/10 bg-[var(--surface)] px-3 py-2 text-sm text-white outline-none transition placeholder:text-slate-400 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
                value={query}
                onInput={() => setIsQueryUsed(false)}
                onChange={(e) => setQuery(e.target.value) }
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button
                type="button"
                onClick={foundCity && isQueryUsed ? () => { setQuery(""); onCityFound(""); } : handleSearch}
                disabled={loading}
                className="shrink-0 cursor-pointer rounded-lg bg-amber-400 px-4 py-2 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-300 disabled:opacity-50"
            >
                {loading ? "Buscando..." : foundCity && isQueryUsed ? "Limpar" : "Buscar"}
            </button>
        </div>
    );
}