import React, { useEffect, useState } from 'react';
import { getPokemonList, getPokemonDetailByUrl, idFromUrl } from '../services/pokeService';
import PokemonCard from './PokemonCard';
import PokemonDetail from './PokemonDetail';
import { useDebounce } from '../hooks/useDebounce';

export default function Pokedex() {
    const [pokemons, setPokemons] = useState([]);
    const [query, setQuery] = useState('');
    const debouncedQuery = useDebounce(query, 300);
    const [typeFilter, setTypeFilter] = useState('all');
    const [selected, setSelected] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);


    useEffect(() => {
        let cancelled = false;
        async function load() {
            setLoading(true);
            try {
                const list = await getPokemonList(151);
                if (cancelled) return;

                const detailsPromises = list.map(async item => {
                    const id = idFromUrl(item.url);
                    const detail = await getPokemonDetailByUrl(item.url);
                    return {
                        id,
                        name: item.name,
                        sprite: detail.sprites?.other?.['official-artwork']?.front_default,
                        types: detail.types || [],
                        abilities: detail.abilities || [],
                        stats: detail.stats || [],
                        raw: detail,
                    };
                });
                const enriched = await Promise.all(detailsPromises);
                if (cancelled) return;
                setPokemons(enriched);


            } catch (err) {
                console.error(err);
                setError(err.message || 'Error');
            } finally {
                if (!cancelled) setLoading(false);
            }
        }
        load();
        return () => { cancelled = true; };
    }, []);

    let types = [];
    pokemons.forEach(pokemon => {
        pokemon.types?.forEach(t => {
            const typeName = t.type?.name || t;
            if (!types.includes(typeName)) {
                types.push(typeName);
            }
        });
    });

    types = ['all', ...types.sort()];

    const filtered = pokemons.filter(p => {
        if (typeFilter !== 'all') {
            const names = (p.types || []).map(t => t.type?.name || t);
            if (!names.includes(typeFilter)) return false;
        }
        if (!debouncedQuery) return true;
        return p.name.toLowerCase().includes(debouncedQuery.toLowerCase()) || String(p.id) === debouncedQuery.trim();
    });


    return (
        <div style={{ padding: 20, fontFamily: 'Inter, system-ui, Arial' }}>
            <header style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
                <h1 style={{ margin: 0 }}>Pokédex</h1>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                    <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar por nombre o #" style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #ddd', minWidth: 220 }} />
                    <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #ddd' }}>
                        {types.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                    <div style={{ marginLeft: 'auto', color: '#666' }}>{loading ? 'Cargando...' : `${filtered.length} / ${pokemons.length} mostrados`}</div>
                </div>
            </header>


            {error && <div style={{ color: 'crimson' }}>Error: {error}</div>}


            <main style={{ width: '100%', padding: '16px', boxSizing: 'border-box' }}>
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                        gap: 16,
                        width: '100%',
                        boxSizing: 'border-box',
                        alignItems: 'start',
                        gridAutoRows: 'auto',
                    }}
                >
                    {filtered.map((p) => (
                        <PokemonCard key={p.id} pokemon={p} onOpen={setSelected} />
                    ))}
                </div>
            </main>

            {selected && <PokemonDetail pokemon={selected} onClose={() => setSelected(null)} />}

        </div>
    );
}