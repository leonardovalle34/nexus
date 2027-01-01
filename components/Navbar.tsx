"use client";

import Link from "next/link";
import { useState } from "react";
import { WA_URL } from "@/lib/site";
import LogoMark from "./LogoMark";

const links = [
  { label: "Revenue AI", href: "/#revenue-ai" },
  { label: "Produtos", href: "/#produtos" },
  { label: "Diagnóstico", href: "/#diagnostico" },
  { label: "White-label", href: "/#white-label" },
  { label: "Blog", href: "/blog" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      className="header"
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      <nav aria-label="Navegação principal" className="wrap header-bar">
        <Link href="/" className="wordmark" aria-label="Nexus, página inicial">
          <LogoMark />
          NEXUS<span>.</span>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Fechar" : "Menu"}
        </button>

        <div id="menu" className="menu" data-open={open}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={close}>
              {l.label}
            </Link>
          ))}
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className="menu-cta"
          >
            Falar no WhatsApp
          </a>
        </div>
      </nav>
    </header>
  );
}
