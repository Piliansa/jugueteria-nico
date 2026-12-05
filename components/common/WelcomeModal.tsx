"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

// Se deja de mostrar solo a partir de esta fecha (7/1/2027)
const FECHA_FIN = new Date("2027-01-07T00:00:00-03:00");
const CLAVE = "bienvenida-fiestas-vista";

const confetti = ["🎄", "⭐", "🎁", "🧸", "🎈", "❄️", "🚂", "🎲", "🪀", "✨", "🎀", "🚗"];

export default function WelcomeModal() {
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    if (new Date() >= FECHA_FIN) return;
    try {
      if (sessionStorage.getItem(CLAVE)) return;
    } catch {
      // si el navegador bloquea el storage, igual mostramos el mensaje
    }
    const t = setTimeout(() => setAbierto(true), 400);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!abierto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") cerrar();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [abierto]);

  function cerrar() {
    setAbierto(false);
    try {
      sessionStorage.setItem(CLAVE, "1");
    } catch {
      // nada
    }
  }

  if (!abierto) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
      onClick={cerrar}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-bienvenida"
        onClick={(e) => e.stopPropagation()}
        className="relative flex min-h-[560px] w-full max-w-md flex-col justify-end overflow-hidden overflow-y-auto rounded-3xl text-center shadow-2xl sm:min-h-[600px]"
        style={{ maxHeight: "94dvh" }}
      >
        {/* foto de fondo: Papá Noel de Lego en la playa del río Uruguay */}
        <Image
          src="/fondo-cartel-lego.jpg"
          alt=""
          fill
          priority
          sizes="448px"
          className="object-cover object-top"
        />

        {/* velo: deja ver la foto arriba y se va aclarando para que el texto se lea */}
        <div aria-hidden="true" className="velo-cartel absolute inset-0" />

        {/* emojis que caen */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {confetti.map((emoji, i) => (
            <span
              key={i}
              className="caer absolute -top-8 text-2xl"
              style={{
                left: `${(i * 8.3) % 95}%`,
                animationDelay: `${(i % 6) * 0.7}s`,
                animationDuration: `${5 + (i % 4)}s`,
              }}
            >
              {emoji}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={cerrar}
          aria-label="Cerrar"
          className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-lg font-bold text-zinc-600 shadow hover:bg-white dark:bg-zinc-800 dark:text-zinc-200"
        >
          ×
        </button>

        <div className="relative z-10 p-6 pt-4">
          <h2
            id="titulo-bienvenida"
            className="font-heading text-4xl leading-tight text-red-600 dark:text-red-400"
          >
            ¡Felices Fiestas!
          </h2>
          <p className="mt-2 font-heading text-xl text-sky-700 dark:text-sky-300">
            Los mejores regalos te esperan 🎁
          </p>
          <p className="mt-3 text-sm font-medium text-zinc-800 dark:text-zinc-100">
            Tenemos juguetes para hacer sonreír a toda la familia.
            ¡Entrá y elegí el tuyo!
          </p>

          <div className="mt-5 flex flex-col gap-2">
            <Link
              href="/catalogo#catalogo"
              onClick={cerrar}
              className="rounded-2xl bg-red-600 px-5 py-3 font-heading text-lg text-white shadow-lg transition hover:bg-red-700 active:scale-95"
            >
              ¡Quiero ver los juguetes! 🧸
            </Link>
            <button
              type="button"
              onClick={cerrar}
              className="rounded-2xl px-5 py-2 text-sm font-semibold text-zinc-700 hover:underline dark:text-zinc-200"
            >
              Seguir mirando
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
