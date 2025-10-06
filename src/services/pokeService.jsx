export const POKE_API_BASE = 'https://pokeapi.co/api/v2';

export async function getPokemonList(limit = 151) {
    const res = await fetch(`${POKE_API_BASE}/pokemon?limit=${limit}`);
    if (!res.ok) throw new Error('Failed fetching pokemon list');
    const data = await res.json();
    return data.results;
}

export async function getPokemonDetailByUrl(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed fetching pokemon detail');
    const data = await res.json();
    return data;
}


export async function getPokemonDetailByName(name) {
    const res = await fetch(`${POKE_API_BASE}/pokemon/${encodeURIComponent(name)}`);
    if (!res.ok) throw new Error('Failed fetching pokemon detail');
    const data = await res.json();
    return data;
}

export function idFromUrl(url) {
    const parts = url.split('/').filter(Boolean);
    return parts[parts.length - 1];
}
