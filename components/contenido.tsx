"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { categorias, certificaciones, educacion, experiencia, habilidades, idiomas, proyectos } from "@/lib/datos";
import { IconoCarrusel, IconoCuadricula, IconoMaletin, IconoMedalla } from "@/components/iconos";

const pestanas = [
  { id: "publicaciones", texto: "Publicaciones", Icono: IconoCuadricula },
  { id: "experiencia", texto: "Experiencia", Icono: IconoMaletin },
  { id: "certificaciones", texto: "Certificaciones", Icono: IconoMedalla },
] as const;

type Pestana = (typeof pestanas)[number]["id"];

export default function Contenido() {
  const [pestana, setPestana] = useState<Pestana>("publicaciones");
  const [categoria, setCategoria] = useState(categorias[0].nombre);

  const lista = proyectos.filter((p) => p.etiquetas.includes(categoria));
  const actual = categorias.find((c) => c.nombre === categoria);

  return (
    <>
      <nav className="mt-8 flex justify-center gap-10 border-b border-borde md:gap-16">
        {pestanas.map(({ id, texto, Icono }) => (
          <button
            key={id}
            onClick={() => setPestana(id)}
            className={`-mb-px flex items-center gap-1.5 border-b py-4 text-xs font-semibold tracking-widest uppercase ${
              pestana === id ? "border-texto text-texto" : "border-transparent text-suave hover:text-texto"
            }`}
          >
            <Icono className="size-3.5" />
            <span className="hidden sm:inline">{texto}</span>
          </button>
        ))}
      </nav>

      {pestana === "publicaciones" && (
        <section>
          {/* categorías: siempre hay una seleccionada */}
          <div className="sin-scroll my-5 flex gap-2 overflow-x-auto md:justify-center">
            {categorias.map((c) => {
              const n = proyectos.filter((p) => p.etiquetas.includes(c.nombre)).length;
              const activa = c.nombre === categoria;
              return (
                <button
                  key={c.nombre}
                  onClick={() => setCategoria(c.nombre)}
                  aria-pressed={activa}
                  className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition ${
                    activa ? "bg-texto text-fondo" : "bg-panel text-texto ring-1 ring-borde hover:bg-borde/50"
                  }`}
                >
                  {c.nombre} <span className={activa ? "opacity-70" : "text-suave"}>{n}</span>
                </button>
              );
            })}
          </div>
          {actual && <p className="mb-4 text-center text-sm text-suave">{actual.descripcion}</p>}
          <ul className="grid grid-cols-3 gap-1 md:gap-1.5">
            {lista.map((p, i) => (
              <li key={p.slug}>
                <Link href={`/p/${p.slug}`} className="group relative block aspect-square overflow-hidden bg-panel">
                  <Image
                    src={p.portada}
                    alt={p.imagenes[0].alt}
                    fill
                    sizes="(min-width: 935px) 310px, 33vw"
                    preload={i < 3}
                    className="object-cover"
                  />
                  {p.imagenes.length > 1 && (
                    <IconoCarrusel className="absolute top-2 right-2 size-5 text-white drop-shadow" />
                  )}
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/55 p-3 text-center text-white opacity-0 transition group-hover:opacity-100">
                    <span className="text-sm font-semibold md:text-base">{p.titulo}</span>
                    <span className="hidden text-xs text-white/80 md:block">{p.herramientas.join(" · ")}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {pestana === "experiencia" && (
        <section className="mx-auto max-w-[614px] space-y-8 pt-4">
          <ol className="space-y-7">
            {experiencia.map((e) => (
              <li key={e.lugar} className="border-l border-borde pl-5">
                <p className="text-xs text-suave">{e.periodo}</p>
                <h3 className="font-semibold">{e.cargo}</h3>
                <p className="text-sm text-suave">{e.lugar}</p>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-sm">
                  {e.puntos.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          <div>
            <h3 className="mb-3 text-xs font-semibold tracking-widest text-suave uppercase">Educación</h3>
            <ul className="space-y-3">
              {educacion.map((e) => (
                <li key={e.lugar} className="text-sm">
                  <p className="font-semibold">{e.titulo}</p>
                  <p className="text-suave">
                    {e.lugar} · {e.periodo}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold tracking-widest text-suave uppercase">Habilidades</h3>
            <ul className="flex flex-wrap gap-2">
              {habilidades.map((h) => (
                <li key={h} className="rounded-full bg-panel px-3 py-1 text-sm ring-1 ring-borde">
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold tracking-widest text-suave uppercase">Idiomas</h3>
            <p className="text-sm">{idiomas.join(" · ")}</p>
          </div>
        </section>
      )}

      {pestana === "certificaciones" && (
        <section className="mx-auto max-w-[614px] pt-4">
          <ul className="divide-y divide-borde">
            {certificaciones.map((c) => (
              <li key={c.nombre} className="flex items-center gap-4 py-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-panel ring-1 ring-borde">
                  <IconoMedalla className="size-5" />
                </span>
                <div className="text-sm">
                  <p className="font-semibold">{c.nombre}</p>
                  {c.emisor && <p className="text-suave">{c.emisor}</p>}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
