import React from 'react';

export default function PokemonDetail({ pokemon, onClose }) {
    if (!pokemon) return null;
    const types = (pokemon.types || []).map(t => t.type?.name || t);
    const stats = (pokemon.stats || []).map(s => ({ name: s.stat.name, value: s.base_stat }));


    return (
        <div style={modalBackdropStyle} role="dialog">
            <div style={modalStyle}>
                <button onClick={onClose} style={closeButtonStyle}>✕</button>
                <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                    <img src={pokemon.sprite} alt={pokemon.name} style={{ width: 220, height: 220, objectFit: 'contain' }} />
                    <div>
                        <h2 style={{ textTransform: 'capitalize', marginTop: 0, color: 'black' }}>{pokemon.name} <small style={{ color: 'black' }}>#{pokemon.id}</small></h2>
                        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
                            {types.map(t => <span key={t} style={{ padding: '6px 10px', borderRadius: 999, background: 'black', textTransform: 'capitalize' }}>{t}</span>)}
                        </div>
                        <h4 style={{ color: 'black' }}>Stats</h4>
                        <ul>
                            {stats.map(s => <li style={{ color: 'black' }} key={s.name}>{s.name}: {s.value}</li>)}
                        </ul>
                        {pokemon.abilities && (
                            <>
                                <h4 style={{ color: 'black' }}>Abilities</h4>
                                <ul>
                                    {pokemon.abilities.map(a => <li key={a.ability.name} style={{ textTransform: 'capitalize', color: 'black' }}>{a.ability.name}</li>)}
                                </ul>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}


const modalBackdropStyle = {
    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
    background: 'rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999
};
const modalStyle = { background: '#fff', padding: 20, borderRadius: 12, width: 'min(980px, 95%)', maxHeight: '90vh', overflow: 'auto', position: 'relative' };
const closeButtonStyle = { position: 'absolute', right: 12, top: 12, border: 'none', background: 'black', fontSize: 18, cursor: 'pointer' };