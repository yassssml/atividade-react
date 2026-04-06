import { useState } from 'react';

export default function FormEmpresa() {
  const [form, setForm] = useState({ nome: "Jonas", empresa: "" });

  const alterarEmpresa = () => {
    setForm(prev => ({ ...prev, empresa: "SENAI" }));
  };

  return (
    <div>
      <p>Nome: {form.nome}</p>
      <p>Empresa: {form.empresa}</p>
      <button onClick={alterarEmpresa}>Mudar Empresa</button>
    </div>
  );
}
