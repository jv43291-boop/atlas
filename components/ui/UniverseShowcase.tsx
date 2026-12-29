import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { withBasePath } from "@/lib/site";

/** Destaque largo do Universo de Notas. A experiência 3D fica em public/universo
 *  e só carrega quando a pessoa clica, para não pesar na página inicial. */
export default function UniverseShowcase() {
  return (
    <article className="atlas-panel group relative overflow-hidden border border-blue-400/25 transition-colors duration-300 hover:border-blue-400/70">
      <div className="relative aspect-[4/3] sm:aspect-video lg:absolute lg:inset-0 lg:aspect-auto">
        <Image
          src={withBasePath("/images/projects/universo/buraco-negro.webp")}
          alt="Universo 3D com um buraco negro no centro, estrelas e planetas em volta"
          fill
          sizes="(min-width: 1440px) 1440px, 100vw"
          className="object-cover transition duration-700 motion-safe:group-hover:scale-[1.03]"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#02070d]/95 via-[#02070d]/60 to-transparent lg:block" />

      <div className="relative flex flex-col p-7 lg:min-h-[560px] lg:max-w-[560px] lg:justify-end lg:p-12">
        <span className="atlas-kicker mb-6 w-fit border-l-2 border-blue-500 pl-3">
          🪐 Experiência interativa
        </span>
        <h3 className="pf-featured__title text-white">Universo de Notas</h3>
        <p className="mt-6 text-lg leading-8 text-slate-300">
          As notas de um projeto viram um universo 3D: as mais conectadas são
          buracos negros, as outras são estrelas, planetas e cometas. Roda
          direto no navegador, inclusive no celular.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {["Three.js", "WebGL", "GLSL", "JavaScript"].map((tech) => (
            <span
              key={tech}
              className="border border-blue-400/20 bg-[#02070d]/70 px-3 py-1 font-mono text-xs text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={withBasePath("/universo/index.html")}
            className="atlas-button-primary"
            data-magnetic
          >
            Explorar o universo <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <Link href="/projetos/universo" className="atlas-button-secondary">
            Como funciona
          </Link>
        </div>
      </div>
    </article>
  );
}
