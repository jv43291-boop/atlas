import SectionTitle from "@/components/ui/SectionTitle";

const frontend = ["Next.js", "React", "Vue 3", "TypeScript", "Tailwind CSS", "Bootstrap 5"];
const backend = ["PHP 8", "MySQL", "APIs REST", "GraphQL", "Docker"];
const ferramentas = [
  "Git / GitHub",
  "GitHub Actions (CI)",
  "Testes automatizados",
  "n8n",
  "Integrações (WhatsApp, Pix, CRM)",
];

// Faixa infinita: a lista é desenhada duas vezes e anda metade da largura,
// então o laço não tem emenda. A cópia é escondida de leitores de tela.
function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const row = (hidden: boolean) => (
    <ul className="pf-marquee__row" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item}>
          <span>{item}</span>
          <span className="pf-marquee__sep" aria-hidden="true">✳</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`pf-marquee ${reverse ? "pf-marquee--rev" : ""}`}>
      <div className="pf-marquee__track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

export default function Stack() {
  return (
    <section id="stack" className="atlas-section atlas-grid py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <SectionTitle
          kicker="05 / Stack"
          line1="O que eu uso"
          line2="pra entregar."
          intro={
            <>
              Tecnologias atuais, com manutenção fácil e sem prender você a um
              fornecedor. Se o seu sistema já existe em outra stack, eu avalio
              antes de propor qualquer troca.
            </>
          }
        />
      </div>

      <div className="pf-marquees mt-12" data-reveal>
        <Marquee items={[...frontend, ...backend]} />
        <Marquee items={ferramentas} reverse />
      </div>
    </section>
  );
}
