import Link from "next/link";
import ProjectHero from "@/components/project/ProjectHero";
import ProjectTechnologies from "@/components/project/ProjectTechnologies";
import ProjectFeatures from "@/components/project/ProjectFeatures";
import Image from "next/image";
import { withBasePath } from "@/lib/site";

export const metadata: Metadata = {
  title: "Atlas — Portfólio Profissional",
  description: "Conheça a construção do Atlas, portfólio em Next.js, React, TypeScript e Tailwind CSS.",
  alternates: { canonical: "/projetos/atlas" },
  openGraph: {
    title: "Atlas — Portfólio Profissional | João Victor Magalhães",
    description: "Portfólio profissional desenvolvido com Next.js, React, TypeScript e Tailwind CSS.",
    url: "/projetos/atlas",
    images: ["/og.png"],
  },
};

export default function AtlasPage() {
  return (
    <main id="conteudo" className="project-page min-h-screen">

      <ProjectHero
        badge="💼 Este site"
        title="Atlas"
        subtitle="O site em que você está agora: portfólio e página de serviços, com animações próprias, publicação automática e pensado para abrir bem no celular."
    
      />

      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">

          <h2 className="text-3xl font-bold">
            Sobre o Projeto
          </h2>

          <p className="mt-6 max-w-4xl leading-8 text-slate-400">
            O Atlas mostra na prática o que entrego em um site: carregamento
            leve, layout que se adapta a qualquer tela, cuidado com
            acessibilidade e preparo para o Google. As animações foram feitas
            sem biblioteca externa e respeitam quem prefere menos movimento.
          </p>

        </div>
      </section>

      <ProjectTechnologies
        title="Tecnologias Utilizadas"
        technologies={[
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Node.js",
          "Git",
          "GitHub",
          "Lucide React",
        ]}
      />

      <ProjectFeatures
        title="Principais Características"
        features={[
          "Layout para celular, tablet e computador",
          "Site estático, sem servidor para manter",
          "Publicação automática a cada alteração",
          "Animações próprias, sem biblioteca externa",
          "Respeito à preferência de movimento reduzido",
          "Dados estruturados e sitemap para o Google",
          "Estatísticas de acesso sem cookies",
          "Botões de WhatsApp com a mensagem pronta",
        ]}
      />

      <section className="px-6 py-8">
        <div className="mx-auto max-w-6xl">
          <a
            href="https://github.com/jv43291-boop/atlas"
            target="_blank"
            rel="noopener noreferrer"
            className="atlas-button-primary"
          >
            Ver código no GitHub
          </a>
        </div>
      </section>

      <section className="px-6 py-16">
  <div className="mx-auto max-w-6xl">

    <h2 className="text-3xl font-bold">
      Preview do Projeto
    </h2>

    <p className="mt-4 max-w-3xl leading-8 text-slate-400">
      A tela inicial do site.
    </p>

    <div className="relative mt-8 aspect-video overflow-hidden border border-blue-400/25 transition hover:border-blue-400/60">

      <Image
        src={withBasePath("/images/projects/atlas/Atlas.webp")}
        alt="Tela inicial do Atlas"
        fill
        sizes="100vw"
        className="object-cover"
      />

    </div>

  </div>

</section>


      <section className="px-6 pb-24">
        <div className="mx-auto max-w-6xl">

          <Link
            href="/"
            className="atlas-button-secondary"
          >
            ← Voltar ao Atlas
          </Link>

        </div>
      </section>

    </main>
  );
}
import type { Metadata } from "next";
