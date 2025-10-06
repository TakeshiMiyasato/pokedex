import React from 'react';

export default function PokemonCard({ pokemon, onOpen }) {
    const types = (pokemon.types || []).map(t => t.type?.name || t);
    return (
        <article
            onClick={() => onOpen && onOpen(pokemon)}
            style={{
                cursor: 'pointer',
                borderRadius: 10,
                padding: 12,
                boxShadow: '0 6px 18px rgba(0,0,0,0.08)',
                background: 'black',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
            }}
            aria-label={`pokemon-${pokemon.name}`}
        >
            <div style={{ width: 120, height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img
                    src={pokemon.sprite}
                    alt={pokemon.name}
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                    onError={(e) => (e.target.style.opacity = 0.6)}
                />
            </div>
            <div style={{ textAlign: 'center' }}>
                <h4 style={{ margin: 0, textTransform: 'capitalize' }}>{pokemon.name}</h4>
                <small>#{pokemon.id}</small>
            </div>
            <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
                {types.slice(0, 3).map(t => (
                    <span key={t} style={{ padding: '4px 8px', borderRadius: 999, fontSize: 12, background: '#f2f2f2', textTransform: 'capitalize', color: 'black' }}>{t}</span>
                ))}
            </div>
        </article>
    );
}