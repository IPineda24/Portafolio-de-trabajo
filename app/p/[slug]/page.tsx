import Image from "next/image";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { perfil, proyectos } from "@/lib/datos";
import Carrusel from "@/components/carrusel";
import { IconoEnlace, IconoFlecha } from "@/components/iconos";

export function generateStaticParams() {
  return proyectos.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/p/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const p = proyectos.find((x) => x.slug === slug);
  return p ? { title: `${p.titulo} · Irvin Pineda`, description: p.resumen } : {};
}

export default function Pagina(props: PageProps<"/p/[slug]">) {
  return (
    <Suspense fallback={<main className="mx-auto w-full max-w-[935px] px-4 pt-10 text-sm text-suave">Cargando…</main>}>
      <Publicacion params={props.params} />
    </Suspense>
  );
}

async function Publicacion({ params }: { params: PageProps<"/p/[slug]">["params"] }) {
  const { slug } = await params;
  const indice = proyectos.findIndex((x) => x.slug === slug);
  if (indice === -1) notFound();
  const p = proyectos[indice];
  const anterior = proyectos[indice - 1];
  const siguiente = proyectos[indice + 1];

  return (
    <main className="mx-auto w-full max-w-[935px] px-0 pb-16 md:px-5 md:pt-8">
      <Link href="/" className="flex items-center gap-1 px-4 py-3 text-sm font-semibold md:px-0">
        <IconoFlecha dir="izq" className="size-4" /> {perfil.usuario}
      </Link>

      <article className="overflow-hidden border-borde md:flex md:rounded-sm md:border">
        <div className="md:flex-1">
          <Carrusel imagenes={p.imagenes} />
        </div>

        <aside className="flex flex-col border-borde md:w-[335px] md:shrink-0 md:border-l">
          <header className="flex items-center gap-3 border-b border-borde px-4 py-3">
            <Image src="/perfil.jpg" alt="" width={32} height={32} className="size-8 rounded-full object-cover" />
            <div className="leading-tight">
              <p className="text-sm font-semibold">{perfil.usuario}</p>
              <p className="text-xs text-suave">{p.tipo}</p>
            </div>
          </header>

          <div className="flex-1 space-y-4 px-4 py-4 text-sm leading-relaxed md:max-h-[560px] md:overflow-y-auto">
            <div>
              <h1 className="text-base font-semibold">{p.titulo}</h1>
              {p.descripcion.map((d) => (
                <p key={d} className="mt-2">
                  {d}
                </p>
              ))}
            </div>

            <div>
              <h2 className="text-xs font-semibold tracking-widest text-suave uppercase">Lo que hice</h2>
              <ul className="mt-2 list-disc space-y-1.5 pl-4">
                {p.logros.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>

            <p className="font-medium text-[#00376b] dark:text-[#e0f1ff]">
              {p.herramientas.map((h) => `#${h.replace(/[^\p{L}\p{N}]/gu, "")}`).join(" ")}
            </p>

            {p.nota && <p className="rounded-md bg-panel px-3 py-2 text-xs text-suave ring-1 ring-borde">{p.nota}</p>}
          </div>

          <footer className="space-y-3 border-t border-borde px-4 py-3">
            {p.enlace && (
              <a
                href={p.enlace.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-lg bg-acento py-2 text-sm font-semibold text-white transition hover:brightness-110"
              >
                {p.enlace.texto} <IconoEnlace className="size-4" />
              </a>
            )}
            {p.anio && <p className="text-[11px] tracking-wide text-suave uppercase">{p.anio}</p>}
          </footer>
        </aside>
      </article>

      <nav className="mt-6 flex justify-between px-4 text-sm font-semibold md:px-0">
        {anterior ? (
          <Link href={`/p/${anterior.slug}`} className="flex items-center gap-1 hover:text-suave">
            <IconoFlecha dir="izq" className="size-4" /> {anterior.titulo}
          </Link>
        ) : (
          <span />
        )}
        {siguiente && (
          <Link href={`/p/${siguiente.slug}`} className="flex items-center gap-1 text-right hover:text-suave">
            {siguiente.titulo} <IconoFlecha className="size-4" />
          </Link>
        )}
      </nav>
    </main>
  );
}
