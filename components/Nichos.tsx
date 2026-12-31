const nichos = [
  ["Clínicas", "confirmar consultas e preencher horários vagos"],
  ["Imobiliárias", "qualificar interessados e marcar visitas"],
  ["Escritórios contábeis", "cobrar documentos e responder dúvidas repetidas"],
  ["E-commerce", "recuperar carrinhos e avisar sobre pedidos"],
  ["Distribuidoras", "retomar clientes que pararam de comprar"],
];

export default function Nichos() {
  return (
    <section className="wrap niches" aria-labelledby="nichos-title">
      <h2 id="nichos-title">Na prática, isso pode ser:</h2>
      <ul>
        {nichos.map(([nome, uso]) => (
          <li key={nome}>
            <strong>{nome}</strong> <span>{uso}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
