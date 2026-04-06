import { useState } from 'react';

export default function ContadorTravado() {
    const [cliques, setCliques] = useState(0);

    const acionarBotao = () => {
        setCliques((prev) => prev + 1);
    };

    return (
        <div>
            <h1>Total de Cliques: {cliques}</h1>
            <button onClick={acionarBotao}>Aumentar</button>
        </div>
    );
}
