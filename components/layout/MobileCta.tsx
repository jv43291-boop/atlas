"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { WHATSAPP_ORCAMENTO } from "@/lib/site";

/**
 * Botão fixo de orçamento, só no celular. Aparece depois do topo da página e
 * some no contato e no rodapé, que já têm os próprios botões.
 */
export default function MobileCta() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const vh = window.innerHeight;
        const end = document.getElementById("contact") ?? document.querySelector("footer");
        const atEnd = end ? end.getBoundingClientRect().top < vh * 0.85 : false;
        setVisible(window.scrollY > vh * 0.7 && !atEnd);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  return (
    <a
      href={WHATSAPP_ORCAMENTO}
      target="_blank"
      rel="noopener noreferrer"
      data-umami-event="whatsapp"
      data-umami-event-origem="botao-fixo"
      className={`pf-fixcta atlas-button-primary ${visible ? "is-on" : ""}`}
      inert={!visible}
    >
      Pedir orçamento <MessageCircle size={16} aria-hidden="true" />
    </a>
  );
}
