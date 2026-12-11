"use client";

import Script from "next/script";
import { useEffect } from "react";

/**
 * Google Analytics 4 + medición de clics en los links de WhatsApp.
 *
 * - Se activa solo si existe la variable NEXT_PUBLIC_GA_ID (ej: G-XXXXXXXXXX).
 *   Sin la variable no carga nada ni mide nada.
 * - Cada clic en un link a WhatsApp (wa.me / api.whatsapp.com) manda el evento
 *   "click_whatsapp" con la página, el texto del botón y si llevaba mensaje armado
 *   (por ejemplo el pedido del carrito).
 */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const ES_WHATSAPP =
  /^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)(?=[/?#]|$)/i;

export default function Analytics() {
  useEffect(() => {
    if (!GA_ID) return;

    function alHacerClic(event: MouseEvent) {
      const objetivo = event.target as Element | null;
      const enlace = objetivo?.closest?.("a");
      if (!enlace) return;

      const href = enlace.getAttribute("href") ?? "";
      if (!ES_WHATSAPP.test(href)) return;

      window.gtag?.("event", "click_whatsapp", {
        pagina: window.location.pathname,
        boton: (enlace.textContent ?? "").trim().slice(0, 60),
        con_mensaje: /[?&]text=/.test(href) ? "si" : "no",
        // asegura que el evento se envíe aunque la página cambie enseguida
        transport_type: "beacon",
      });
    }

    document.addEventListener("click", alHacerClic);
    return () => document.removeEventListener("click", alHacerClic);
  }, []);

  if (!GA_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
      </Script>
    </>
  );
}
