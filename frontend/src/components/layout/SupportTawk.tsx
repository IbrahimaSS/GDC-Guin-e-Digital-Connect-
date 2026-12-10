"use client";

import Script from "next/script";
import { useEffect } from "react";

/** Widget officiel Tawk.to (assistance en direct). */
const SCRIPT_TAWK = "https://embed.tawk.to/6b1976bef41b7043e656ebd1/1k9dnfmma";

interface TawkApi {
  customStyle?: { zIndex?: number };
  onLoad?: () => void;
  showWidget?: () => void;
  hideWidget?: () => void;
}

declare global {
  interface Window {
    Tawk_API?: TawkApi;
    Tawk_LoadStart?: Date;
  }
}

/** Nombre de layouts qui affichent le widget (pages publiques, connexion et inscription). */
let affichages = 0;

/**
 * Prépare l'objet attendu par Tawk.to avant le chargement de son script.
 * Le widget passe au-dessus de l'en-tête (z-40), mais sous les fenêtres et panneaux (z-50),
 * la carte d'installation de l'application (z-80) et les notifications (z-100).
 */
function tawk(): TawkApi | null {
  if (typeof window === "undefined") return null;
  if (!window.Tawk_API) {
    window.Tawk_API = {
      customStyle: { zIndex: 45 },
      // Chargé pendant qu'on était sur une page publique, puis navigation vers un espace connecté : masqué.
      onLoad: () => {
        if (affichages === 0) window.Tawk_API?.hideWidget?.();
      },
    };
    window.Tawk_LoadStart = new Date();
  }
  return window.Tawk_API;
}
tawk();

/**
 * Assistance Tawk.to sur les pages publiques. Le script n'est chargé qu'une fois (next/script le
 * déduplique), pendant que le navigateur est inactif, sans ralentir l'affichage de la page. Dans les
 * espaces client, technicien et administrateur, il n'est pas chargé, ou masqué s'il l'était déjà.
 */
export default function SupportTawk() {
  useEffect(() => {
    affichages++;
    tawk()?.showWidget?.();
    return () => {
      affichages--;
      if (affichages === 0) tawk()?.hideWidget?.();
    };
  }, []);

  // Sans attribut crossorigin : le serveur de Tawk.to ne renvoie pas d'en-tête CORS, le navigateur
  // bloquerait alors le script (vérifié dans Chrome).
  return <Script id="tawk-to" src={SCRIPT_TAWK} strategy="lazyOnload" />;
}
