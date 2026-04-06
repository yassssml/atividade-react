import React from 'react';

export default function ListagemAntiga() {
    const itens = ['Espada', 'Escudo', 'Poção'];

    return (
        <ul>
            {itens.map((item, i) => (
                <li key={i}>{item}</li>
            ))}
        </ul>
    );
}
