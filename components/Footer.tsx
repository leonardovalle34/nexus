import Link from "next/link";
import LogoMark from "./LogoMark";
import { LINKEDIN_URL, WA_LABEL, WA_URL } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <LogoMark />
        <p>
          <strong>Nexus Tecnologia</strong>
          <br />
          Joinville/SC
        </p>
        <p>
          WhatsApp
          <br />
          <a href={WA_URL} target="_blank" rel="noopener noreferrer">
            {WA_LABEL}
          </a>
        </p>
        <nav aria-label="Rodapé">
          <Link href="/blog">Blog</Link>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}
