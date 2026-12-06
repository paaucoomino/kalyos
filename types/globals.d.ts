/* Kalyos · tipus per a la comprovació de tipus (npm run typecheck).
   Només serveixen per revisar el codi: el navegador no els carrega. */

/** API de claude.ai (només existeix quan l'app s'obre com a artefacte). */
declare var claude: { use(name: string): any } | undefined;

interface Window {
  /** Idioma triat abans de carregar l'app (el posa index.html). */
  KALYOS_LANG?: Record<string, any>;
  /** Ganxo per a les proves automàtiques. */
  __kalyos?: Record<string, any>;
  claude?: typeof claude;
}

/* A Kalyos tots els esdeveniments vénen d'elements de la pàgina (botons, camps,
   enllaços), així que el destí sempre té les propietats d'un element. */
interface EventTarget {
  id?: string;
  value?: string;
  checked?: boolean;
  classList?: DOMTokenList;
  closest?(selector: string): HTMLElement | null;
  matches?(selector: string): boolean;
  getAttribute?(name: string): string | null;
  click?(): void;
}
