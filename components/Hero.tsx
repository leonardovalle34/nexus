import { WA_URL } from "@/lib/site";
import LogoMark from "./LogoMark";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-inner">
        <h1 id="hero-title">
          IA e dados trabalhando pela receita da sua empresa
        </h1>
        <div className="hero-side">
          <p className="lead">
            Agentes de IA, automação e BI que atendem, qualificam, agendam e
            mostram os números do negócio, com seus dados organizados e
            protegidos. Sem aumentar sua equipe.
          </p>
          <div className="actions">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="button"
            >
              Falar no WhatsApp
            </a>
            <a href="#diagnostico" className="text-link">
              Pedir um diagnóstico gratuito
            </a>
          </div>
        </div>
        <LogoMark className="hero-mark" signals />
      </div>
    </section>
  );
}
