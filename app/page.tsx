import Image from "next/image";
import { perfil, proyectos, certificaciones } from "@/lib/datos";
import { IconoCorreo, IconoEnlace, IconoUbicacion } from "@/components/iconos";
import Contenido from "@/components/contenido";

export default function Inicio() {
  const cifras = [
    { valor: proyectos.length, texto: "proyectos" },
    { valor: certificaciones.length, texto: "certificaciones" },
    { valor: "3+", texto: "años de experiencia" },
  ];

  return (
    <main className="mx-auto w-full max-w-[935px] px-4 pt-6 pb-16 md:px-5 md:pt-10">
      {/* banner de presentación */}
      <header className="overflow-hidden rounded-2xl border border-borde">
        <div className="h-24 bg-gradient-to-r from-[#e8edf9] via-[#eef2fb] to-[#f6f0ea] md:h-32 dark:from-[#141a2a] dark:via-[#16161d] dark:to-[#1c1712]" />

        <div className="px-5 pb-6 md:px-8">
          <div className="-mt-12 flex flex-col gap-4 md:-mt-14 md:flex-row md:items-end md:justify-between">
            <Image
              src="/perfil.jpg"
              alt="Foto de Irvin Pineda"
              width={112}
              height={112}
              preload
              className="size-24 rounded-2xl border-4 border-fondo object-cover shadow-sm md:size-28"
            />
            <div className="flex gap-2 md:pb-1">
              <a
                href={`mailto:${perfil.correo}`}
                className="rounded-lg bg-texto px-4 py-2 text-sm font-semibold text-fondo transition hover:opacity-85"
              >
                Contactar
              </a>
              <a
                href={perfil.cv}
                download
                className="rounded-lg px-4 py-2 text-sm font-semibold ring-1 ring-borde transition hover:bg-panel"
              >
                Descargar CV
              </a>
            </div>
          </div>

          <div className="mt-4 md:flex md:items-start md:justify-between md:gap-10">
            <div className="max-w-xl">
              <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">{perfil.nombre}</h1>
              <p className="mt-0.5 text-base text-suave">{perfil.rol}</p>
              <p className="mt-3 text-sm leading-relaxed">{perfil.bio.join(" ")}</p>

              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-suave">
                <li className="flex items-center gap-1.5">
                  <IconoUbicacion className="size-4" /> {perfil.ubicacion}
                </li>
                <li>
                  <a href={`mailto:${perfil.correo}`} className="flex min-w-0 items-center gap-1.5 break-all hover:text-texto">
                    <IconoCorreo className="size-4 shrink-0" /> {perfil.correo}
                  </a>
                </li>
                <li>
                  <a href={perfil.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-texto">
                    <IconoEnlace className="size-4" /> LinkedIn
                  </a>
                </li>
                <li>
                  <a href={perfil.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-texto">
                    <IconoEnlace className="size-4" /> GitHub
                  </a>
                </li>
              </ul>
            </div>

            <ul className="mt-5 grid grid-cols-3 divide-x divide-borde rounded-xl bg-panel py-3 text-center md:mt-1 md:w-[300px] md:shrink-0">
              {cifras.map((c) => (
                <li key={c.texto} className="px-2 leading-tight">
                  <span className="block text-xl font-semibold">{c.valor}</span>
                  <span className="text-xs text-suave">{c.texto}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      <Contenido />
    </main>
  );
}
