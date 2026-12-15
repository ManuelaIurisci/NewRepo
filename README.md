# What if — Agenzia di Comunicazione

Sito statico multipagina basato su **Bootstrap 5** + CSS custom. Pronto da aprire in Visual Studio Code.

## Struttura

```
/
├── index.html          ← Home
├── agenzia.html        ← Chi siamo, manifesto, metodo, team
├── servizi.html        ← Dettaglio servizi + processo
├── lavori.html         ← Portfolio filtrabile + premi
├── contatti.html       ← Form + info + mappa (placeholder)
├── robots.txt
├── sitemap.xml
├── css/
│   └── style.css       ← Stili custom (sopra a Bootstrap)
├── js/
│   └── main.js         ← Menu mobile, reveal-on-scroll, form
└── images/
    ├── logo.svg
    ├── logo-light.svg
    ├── favicon.svg
    └── placeholder.svg
```

## Come aprirlo

1. Apri la cartella in **Visual Studio Code**.
2. Installa l'estensione **Live Server** (opzionale ma consigliato).
3. Tasto destro su `index.html` → "Open with Live Server".

Bootstrap e Google Fonts sono caricati da CDN: serve solo connessione internet.

## Design system

- **Tipografia:** Instrument Serif (display, editoriale) + Space Grotesk (UI/body)
- **Palette:** `#0E0E10` (ink), `#FAF7F2` (paper), `#F1EBE0` (paper-2), `#FF5A36` (accent corallo)
- Tutte le variabili sono in `:root` dentro `css/style.css` — modificale lì per ribrandizzare.

## Sostituire gli asset

I file SVG in `images/` sono placeholder originali. Per pubblicare:

1. Sostituisci `logo.svg`, `logo-light.svg`, `favicon.svg` con i tuoi loghi reali.
2. I riquadri con pattern a righe (`.img-placeholder`) sono segnaposto — sostituiscili con `<img src="images/case-01.jpg" alt="…">`.
3. Verifica che ogni immagine abbia un `alt` descrittivo per SEO + accessibilità.

## SEO & GEO incluso

Ogni pagina contiene:

- `<title>` e `<meta name="description">` ottimizzati e unici
- `<meta name="keywords">`
- **Open Graph** + **Twitter Card** per i social
- **Canonical URL**
- **Meta GEO**: `geo.region`, `geo.placename`, `geo.position`, `ICBM`
- **Schema.org JSON-LD**: `Organization`, `WebSite`, `LocalBusiness`, `Service`, `CollectionPage`, `AboutPage`
- `robots.txt` + `sitemap.xml`
- `lang="it"`, viewport responsive, font preconnect

**Da fare prima del go-live:**

- Sostituisci `https://www.whatif-example.it/` con il dominio reale in tutti i file (cerca-e-sostituisci).
- Aggiorna lat/long in `geo.position` e `ICBM` con la sede reale.
- Inserisci indirizzo, telefono, P.IVA reali nei JSON-LD e nei footer.
- Aggiungi le tue Google Search Console / Bing Webmaster verifications.
- Inserisci un cookie banner GDPR-compliant.
- Considera un piccolo CMS (Decap, Statamic) se vuoi gestire le news/case.

## Responsive

Testato su breakpoint:

- **Mobile** < 700px (menu hamburger, single column)
- **Tablet** 700–900px
- **Desktop** > 900px

## Performance

- Bootstrap caricato da `cdn.jsdelivr.net` (Subresource cache friendly)
- Font con `display=swap`
- Nessuna immagine pesante: tutto SVG inline o placeholder
- CSS unico, ~19 KB
