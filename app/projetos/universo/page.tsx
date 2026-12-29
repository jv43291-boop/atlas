import type { Metadata } from "next";
import Link from "next/link";
import ProjectHero from "@/components/project/ProjectHero";
import ProjectTechnologies from "@/components/project/ProjectTechnologies";
import ProjectFeatures from "@/components/project/ProjectFeatures";
import ProjectGallery from "@/components/project/ProjectGallery";
import { withBasePath } from "@/lib/site";

export const metadata: Metadata = {
  title: "Universo de Notas — Visualização 3D interativa",
  description:
    "As notas de um projeto transformadas em universo 3D no navegador, com buracos negros, estrelas, planetas e cometas. Feito com Three.js e shaders GLSL.",
  alternates: { canonical: "/projetos/universo" },
  openGraph: {
    title: "Universo de Notas | João Victor Magalhães",
    description:
      "Notas viram um universo 3D interativo no navegador, com Three.js e shaders GLSL.",
    url: "/projetos/universo",
    images: ["/images/projects/universo/og.jpg"],
  },
};

export default function UniversoPage() {
  return (
    <main id="conteudo" className="project-page min-h-screen">
      <ProjectHero
        badge="🪐 Experiência interativa"
        title="Universo de Notas"
        subtitle="Um gráfico com centenas de notas ligadas entre si costuma virar um emaranhado de linhas. Aqui ele virou um universo 3D em que dá para passear, buscar e entender o que é central no projeto."
        image="/images/projects/universo/universo.webp"
      />

      <section className="px-6 lg:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-3">
          <a
            href={withBasePath("/universo/index.html")}
            className="atlas-button-primary"
          >
            Explorar o universo
          </a>
          <p className="text-slate-400">
            Cerca de 1 MB. A demonstração usa um projeto fictício.
          </p>
        </div>
      </section>

      <section className="px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <h2 className="text-4xl text-white">Como funciona</h2>
          <div className="mt-6 max-w-3xl space-y-5 text-lg leading-8 text-slate-400">
            <p>
              O tamanho e o tipo de cada astro vêm dos dados. As notas com mais
              ligações viram buracos negros, as seguintes viram estrelas e o
              restante orbita uma nota a que está ligado. Nota sem ligação
              nenhuma vira cometa. A cor mostra a área do projeto.
            </p>
            <p>
              Planetas, estrelas e nebulosas são desenhados por código na placa
              de vídeo, sem nenhuma foto ou textura pronta. No buraco negro, o
              caminho da luz é calculado ponto a ponto, por isso o fundo aparece
              curvado em volta dele.
            </p>
            <p>
              A versão original é um plugin para o Obsidian que lê as notas de
              verdade e avisa quando algo muda. O desenvolvimento teve apoio de
              inteligência artificial.
            </p>
          </div>
        </div>
      </section>

      <ProjectFeatures
        title="O que dá para fazer"
        features={[
          "Girar, aproximar e viajar até qualquer astro",
          "Buscar uma nota pelo nome",
          "Destacar uma área pela legenda",
          "Ver as ligações de cada nota",
          "Passeio automático da câmera",
          "Supernovas, meteoros e pulsares com a tela parada",
          "Salvar imagens em Full HD e 4K",
          "Qualidade ajustada para celular e computador",
        ]}
      />

      <ProjectTechnologies
        title="Tecnologias"
        technologies={["Three.js", "WebGL", "GLSL", "JavaScript", "API do Obsidian", "esbuild"]}
      />

      <ProjectGallery
        title="Galeria"
        items={[
          {
            title: "Buraco negro",
            description: "A nota mais conectada do projeto, com o disco de matéria e a luz curvada em volta.",
            image: "/images/projects/universo/buraco-negro.webp",
          },
          {
            title: "Planeta com anéis",
            description: "Relevo, sombra e anéis gerados por código, diferentes em cada nota.",
            image: "/images/projects/universo/planeta.webp",
          },
          {
            title: "Supernova",
            description: "Um dos eventos que acontecem quando a tela fica parada.",
            image: "/images/projects/universo/supernova.webp",
          },
        ]}
      />

      <section className="px-6 pb-24 lg:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-wrap gap-3">
          <a href={withBasePath("/universo/index.html")} className="atlas-button-primary">
            Explorar o universo
          </a>
          <Link href="/#projects" className="atlas-button-secondary">
            ← Voltar aos projetos
          </Link>
        </div>
      </section>
    </main>
  );
}
