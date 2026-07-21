# FotovoltaicoPronto

Landing page per FotovoltaicoPronto (impianti fotovoltaici chiavi in mano), realizzata sullo stesso modello dei siti BagnoPronto e SerramentoPronto: single-page React + Vite + TypeScript, styling con Tailwind (via CDN), animazioni scroll con `motion` (Framer Motion) in stile Apple.

## Sviluppo

```bash
npm install
npm run dev
```

## Build di produzione

```bash
npm run build
npm run preview
```

## Dati segnaposto da sostituire prima della pubblicazione

Alcuni contenuti sono placeholder perché non ancora forniti:

- **Telefono**: `components/Header.tsx` — costante `PHONE_DISPLAY` / `PHONE_TEL` (attualmente `000 000 0000`).
- **P.IVA e indirizzo sede**: `components/Footer.tsx` (commento `TODO`).
- **Privacy Policy / Cookie Policy**: `components/Footer.tsx` — link attualmente puntano a `#`, da collegare a un provider reale (es. Iubenda) prima di andare online.
- **Immagini**: attualmente foto Unsplash generiche a tema fotovoltaico; da sostituire con foto reali degli impianti/team quando disponibili.
- **Form lead**: il form usa l'attributo `data-netlify="true"`, pensato per hosting su Netlify (come i siti gemelli). Se si usa un altro hosting, va sostituita la logica di invio in `components/LeadForm.tsx`.

## Struttura

Nessun selettore di città: il sito è unico e copre le tre aree servite (Brescia, Bergamo, Milano), mostrate in Hero, Testimonianze e FAQ. Non è presente un configuratore AI (come nel sito BagnoPronto), su richiesta esplicita.
