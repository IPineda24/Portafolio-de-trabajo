"use client";

import Image from "next/image";
import { useState } from "react";
import { IconoFlecha } from "@/components/iconos";

type Props = { imagenes: { src: string; alt: string }[] };

export default function Carrusel({ imagenes }: Props) {
  const [i, setI] = useState(0);
  const total = imagenes.length;

  return (
    <div className="relative flex aspect-[4/3] w-full items-center bg-panel md:aspect-auto md:h-full md:min-h-[520px]">
      {imagenes.map((img, n) => (
        <Image
          key={img.src}
          src={img.src}
          alt={img.alt}
          fill
          sizes="(min-width: 935px) 600px, 100vw"
          preload={n === 0}
          className={`object-contain transition-opacity duration-300 ${n === i ? "opacity-100" : "opacity-0"}`}
        />
      ))}

      {total > 1 && (
        <>
          {i > 0 && (
            <button
              onClick={() => setI(i - 1)}
              aria-label="Imagen anterior"
              className="absolute left-3 flex size-8 items-center justify-center rounded-full bg-white/85 text-black shadow"
            >
              <IconoFlecha dir="izq" className="size-4" />
            </button>
          )}
          {i < total - 1 && (
            <button
              onClick={() => setI(i + 1)}
              aria-label="Imagen siguiente"
              className="absolute right-3 flex size-8 items-center justify-center rounded-full bg-white/85 text-black shadow"
            >
              <IconoFlecha className="size-4" />
            </button>
          )}
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1">
            {imagenes.map((img, n) => (
              <button
                key={img.src}
                onClick={() => setI(n)}
                aria-label={`Ver imagen ${n + 1}`}
                className={`size-1.5 rounded-full ${n === i ? "bg-acento" : "bg-black/25 dark:bg-white/30"}`}
              />
            ))}
          </div>
          <span className="absolute top-3 right-3 rounded-full bg-black/60 px-2 py-0.5 text-xs text-white">
            {i + 1}/{total}
          </span>
        </>
      )}
    </div>
  );
}
