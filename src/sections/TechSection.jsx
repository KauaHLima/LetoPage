import { Database, Monitor, Plug, Radio, Server, Smartphone } from 'lucide-react';
import tecnologiaImage from '../assets/images/tecnologia.webp';
import {
  ArchitectureDiagram,
  Container,
  NetworkCanvas,
  Reveal,
  RevealGroup,
  RevealItem,
} from '../components';
import { techContent } from '../data/tech';

const ICON_MAP = {
  server: Server,
  database: Database,
  plug: Plug,
  radio: Radio,
  monitor: Monitor,
  smartphone: Smartphone,
};

export default function TechSection() {
  return (
    <section
      id="tecnologia"
      aria-labelledby="tecnologia-title"
      className="relative overflow-hidden bg-[#061A33] py-24 text-white sm:py-32"
    >
      {/* Imagem tecnologia.webp + overlay em gradiente */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <img
          src={tecnologiaImage}
          alt=""
          loading="lazy"
          width={1280}
          height={720}
          className="h-full w-full object-cover opacity-30"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(6, 26, 51, 0.92) 0%, rgba(6, 26, 51, 0.78) 50%, rgba(6, 26, 51, 0.96) 100%)',
          }}
        />
      </div>

      {/* Canvas leve de partículas/pontos de rede (máx. 40, pausa fora da viewport) */}
      <NetworkCanvas maxParticles={38} className="z-[1]" />

      <Container className="relative z-10">
        {/* Cabeçalho claro sobre azul-marinho profundo */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <div
            aria-hidden="true"
            className="mx-auto mb-4 h-1 w-12 rounded-full bg-leto-teal"
          />
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-sky-300">
            {techContent.eyebrow}
          </p>
          <h2
            id="tecnologia-title"
            className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            {techContent.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
            {techContent.subtitle}
          </p>
        </Reveal>

        {/* Grade de 6 itens em cards glass que acendem no hover */}
        <RevealGroup
          stagger={0.08}
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {techContent.stackItems.map((item) => {
            const Icon = ICON_MAP[item.icon] ?? Server;

            return (
              <RevealItem key={item.id} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-2xl border border-white/15 border-t-2 border-t-leto-teal/80 bg-white/[0.06] p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-leto-teal/80 hover:bg-white/[0.11] hover:shadow-[0_0_32px_-8px_rgba(0,200,150,0.45)]">
                  {/* Brilho interno suave ao passar o mouse */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-leto-teal/0 blur-2xl transition-colors duration-300 group-hover:bg-leto-teal/25"
                  />
                  <div className="relative z-10 flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-leto-blue/25 text-leto-teal transition-all duration-300 group-hover:bg-leto-teal group-hover:text-[#061A33]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-xs font-extrabold uppercase tracking-[0.14em] text-sky-300 transition-colors group-hover:text-leto-teal">
                      {item.label}
                    </h3>
                  </div>
                  <p className="relative z-10 mt-4 text-base font-medium leading-relaxed text-white">
                    {item.value}
                  </p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>

        {/* Diagrama de arquitetura em SVG com linhas animadas (stroke-dashoffset) */}
        <Reveal delay={0.12} className="mt-12">
          <ArchitectureDiagram />
        </Reveal>
      </Container>
    </section>
  );
}
