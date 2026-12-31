import AutomationDiagram from "./AutomationDiagram";
import LogoMark from "./LogoMark";
import DiagnosticoForm from "./DiagnosticoForm";

const revenue = [
  ["Qualifica leads", "Descobre o que a pessoa precisa antes de chamar o vendedor."],
  ["Faz follow-up", "Retoma o contato no dia combinado, sem depender de lembrete."],
  ["Reativa clientes parados", "Volta a falar com quem já comprou e sumiu."],
  ["Recupera oportunidades", "Reabre orçamentos que ficaram sem resposta."],
  ["Agenda reuniões", "Combina o horário e deixa a conversa pronta para o time."],
];

const conversa: { de: "agente" | "cliente"; texto: string }[] = [
  {
    de: "agente",
    texto:
      "Oi, Renata! Você pediu um orçamento de embalagens na semana passada. Ficou alguma dúvida?",
  },
  { de: "cliente", texto: "Oi! Achei o prazo longo e acabei deixando pra lá" },
  { de: "agente", texto: "Entendi. Para quando você precisa?" },
  { de: "cliente", texto: "Dia 20, no máximo" },
  {
    de: "agente",
    texto:
      "Já anotei aqui para o comercial. Prefere falar com eles amanhã às 10h ou às 14h30?",
  },
  { de: "cliente", texto: "10h tá ótimo" },
];

const perguntas = [
  ["Vendas", "O que está vendendo e o que parou?"],
  ["Operação", "Onde o trabalho está acumulando?"],
  ["Financeiro", "O que entra, o que sai e o que está atrasado?"],
];

const papeis = [
  ["#revenue-ai", "Revenue AI", "vende"],
  ["#agente-whatsapp", "Agente de IA", "atende"],
  ["#bi", "BI", "mostra os números"],
  ["#dados-sob-controle", "Dados sob Controle", "organiza"],
  ["#dados-seguros", "Dados Seguros", "protege"],
];

const dores = [
  [
    "O sistema vive travando.",
    "Achamos o que deixa o banco de dados lento e corrigimos.",
  ],
  [
    "Se der problema, perdemos tudo?",
    "Deixamos o backup rodando e acompanhado.",
  ],
  [
    "Tem cliente repetido e cadastro errado.",
    "Limpamos os dados e migramos para o sistema novo, se for o caso.",
  ],
  [
    "Está tudo no ERP, mas não consigo tirar.",
    "Extraímos os dados para você usar onde precisar.",
  ],
];

const protecoes = [
  ["Cada pessoa vê só o que precisa", "Acessos e permissões revistos, inclusive os de quem já saiu."],
  ["Backup testado de verdade", "Restauramos uma cópia para confirmar que ela funciona."],
  ["Menos risco de vazamento e sequestro de dados", "Fechamos as brechas mais comuns, incluindo as usadas por ransomware."],
  ["Banco de dados e nuvem bem configurados", "Revisamos o que está exposto na internet sem precisar."],
];

export default function Produtos() {
  return (
    <section id="produtos" aria-labelledby="produtos-title">
      <div className="wrap products-intro">
        <h2 id="produtos-title">
          Produtos para vender mais e operar com menos trabalho manual.
        </h2>
        <ul className="roles">
          {papeis.map(([href, nome, papel]) => (
            <li key={href}>
              <a href={href}>{nome}</a> {papel}.
            </li>
          ))}
        </ul>
      </div>

      <article id="revenue-ai" className="wrap revenue">
        <div className="revenue-text">
          <h3 className="display">Revenue AI</h3>
          <p className="lead">
            Um agente de IA focado em receita. Conversa no WhatsApp 24 horas por
            dia, com tom humano, e cuida das vendas que costumam ficar para
            depois.
          </p>
          <dl className="revenue-list">
            {revenue.map(([titulo, texto]) => (
              <div key={titulo}>
                <dt>{titulo}</dt>
                <dd>{texto}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="chat">
          <p className="chat-name">
            <LogoMark />
            Revenue AI
          </p>
          <ol>
            {conversa.map((m) => (
              <li key={m.texto} className={m.de}>
                <span className="sr-only">
                  {m.de === "agente" ? "Revenue AI: " : "Cliente: "}
                </span>
                {m.texto}
              </li>
            ))}
          </ol>
          <figcaption>
            Conversa ilustrativa: o agente retoma um orçamento parado.
          </figcaption>
        </figure>
      </article>

      <article id="agente-whatsapp" className="wrap product whatsapp">
        <h3>Agente de IA no WhatsApp</h3>
        <div>
          <p className="lead">
            Atende, qualifica, agenda e confirma. Tudo integrado à agenda e ao
            CRM que a empresa já usa.
          </p>
          <p className="muted">
            Quando o assunto pede uma pessoa, a conversa segue para o seu time.
          </p>
        </div>
      </article>

      <article id="bi" className="wrap product bi">
        <div>
          <h3>BI &amp; Dados</h3>
          <p className="muted">
            Os números da empresa em um painel só, atualizado sozinho. Nós
            cuidamos do caminho inteiro, da coleta dos dados ao dashboard.
          </p>
        </div>
        <dl className="questions">
          {perguntas.map(([area, pergunta]) => (
            <div key={area}>
              <dt>{area}</dt>
              <dd>{pergunta}</dd>
            </div>
          ))}
        </dl>
      </article>

      <article id="dados-sob-controle" className="wrap product control">
        <div className="control-head">
          <h3>Dados sob Controle</h3>
          <p className="lead">
            O banco de dados da empresa organizado, rápido e com manutenção
            recorrente, para o sistema não parar no meio do expediente.
          </p>
        </div>
        <dl className="pains">
          {dores.map(([dor, solucao]) => (
            <div key={dor}>
              <dt>{dor}</dt>
              <dd>{solucao}</dd>
            </div>
          ))}
        </dl>
      </article>

      <article id="dados-seguros" className="wrap product secure">
        <div>
          <h3>Dados Seguros</h3>
          <p className="lead">
            Segurança de dados e LGPD para pequenas e médias empresas, sem
            complicação.
          </p>
          <p className="muted">
            Todo mês fazemos a manutenção e enviamos um relatório simples: o que
            foi feito, o que está em ordem e o que pede atenção.
          </p>
        </div>
        <dl className="protections">
          {protecoes.map(([titulo, texto]) => (
            <div key={titulo}>
              <dt>{titulo}</dt>
              <dd>{texto}</dd>
            </div>
          ))}
        </dl>
      </article>

      <article id="automacao" className="automation">
        <div className="wrap automation-inner">
          <div>
            <h3>Automação n8n + IA</h3>
            <p className="big-line">
              O pedido entra na loja, aparece no ERP e o cliente é avisado no
              WhatsApp. <span>Ninguém digitou nada duas vezes.</span>
            </p>
            <p>
              Conectamos sistemas que não se falam e eliminamos a tarefa manual que
              se repete todo dia.
            </p>
          </div>
          <AutomationDiagram />
        </div>
      </article>

      <article id="diagnostico" className="paper">
        <div className="wrap audit">
          <div>
            <h3 className="display">Auditoria de Dados &amp; IA</h3>
            <p className="lead">
              Um diagnóstico gratuito de 30 minutos que mostra onde a empresa
              perde tempo e dinheiro.
            </p>
            <p className="muted">
              É por aqui que começamos. Você conta como a operação funciona
              hoje, e nós apontamos o que vale resolver primeiro.
            </p>
          </div>
          <DiagnosticoForm />
        </div>
      </article>

      <article className="wrap product apps">
        <h3>Sites e apps sob medida</h3>
        <p className="muted">
          Para quando o projeto precisa de uma tela própria: um portal para o
          cliente, um sistema interno ou um site que converse com o resto.
        </p>
      </article>
    </section>
  );
}
