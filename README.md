# OPSCHUDDING – De Spiegel

Een confronterende spiegel die jouw "probleemvraag" herkadert naar het onderliggende spanningsveld en je één simpele interventie geeft.

**Niet om je gelijk te geven. Om je wakker te maken.**

## Quickstart

```bash
# Installeer dependencies
npm install

# Start development server
npm run dev

# Open in browser
open http://localhost:3000
```

## Hoe het werkt

1. **Input** – Je voert je probleem in zoals je het aan jezelf verkoopt
2. **Ontregeling** – Een korte punchline confronteert je
3. **Benoeming** – Het onderliggende spanningsveld wordt benoemd
4. **Keuze** – Je kiest: wegkijken, gesprek aangaan, of schuren
5. **Instrument** – Je krijgt één interventie: een vraag, besluit, of afspraak
6. **Contact** – Optioneel: plan een gesprek met OPSCHUDDING

## Tech Stack

- **Next.js 14+** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Lokale JSON content** (geen database)
- **Optioneel: OpenAI** (achter feature flag)

## Project Structuur

```
/app
  page.tsx              # Hoofdflow (single page)
  layout.tsx            # Root layout met fonts
  globals.css           # Tailwind + custom styles
  /components           # UI componenten
  /lib
    types.ts            # TypeScript types
    rules.ts            # Rules engine
    copy.ts             # UI teksten
    openai.ts           # Optionele AI integratie

/content
  tensions.json         # 8 spanningsvelden
  interventions.json    # 16 interventies

/__tests__
  rules.test.ts         # Unit tests voor rules engine
```

## Content Aanpassen

### Spanningsvelden toevoegen/wijzigen

Bewerk `/content/tensions.json`:

```json
{
  "id": "nieuwe_spanning",
  "name": "Nieuwe Spanning",
  "mirror": "De confronterende spiegel-zin.",
  "keywords": ["woord1", "woord2"],
  "patterns": ["patroon in zinnen", "ander patroon"]
}
```

**Velden:**
- `id` – Unieke identifier (snake_case)
- `name` – Korte naam voor display
- `mirror` – De confronterende zin die getoond wordt
- `keywords` – Losse woorden die matchen (1 punt per match)
- `patterns` – Zinsdelen die matchen (2 punten per match)

### Interventies toevoegen/wijzigen

Bewerk `/content/interventions.json`:

```json
{
  "id": "spanning_normal_1",
  "tensionId": "spanning_id",
  "mode": "normal",
  "type": "question",
  "text": "De interventie tekst."
}
```

**Velden:**
- `id` – Unieke identifier
- `tensionId` – Moet matchen met een tension.id
- `mode` – `"normal"` of `"hard"` (intensiteit)
- `type` – `"question"`, `"decision"`, of `"agreement"`
- `text` – De daadwerkelijke interventie

**Let op:** Zorg dat elke spanning minimaal 1 `normal` en 1 `hard` interventie heeft.

### UI Teksten aanpassen

Bewerk `/app/lib/copy.ts` voor alle UI teksten.

## Rules Engine

De rules engine matcht user input aan spanningsvelden:

1. Input wordt genormaliseerd (lowercase, punctuatie verwijderd)
2. Elk spanningsveld krijgt een score:
   - Keywords: +1 punt per match
   - Patterns: +2 punten per match
3. Hoogste score wint
4. Bij geen matches: fallback naar "Vermijding"

### Testen

```bash
npm test
```

## OpenAI Integratie (Optioneel)

De app werkt standaard met de deterministische rules engine. Optioneel kun je AI-powered matching inschakelen:

1. Maak een `.env.local` bestand:
```env
NEXT_PUBLIC_USE_AI=true
OPENAI_API_KEY=sk-...
```

2. Herstart de development server

**Let op:** De app werkt altijd, ook zonder API key. AI is een opt-in verbetering.

## Design Principes

- **Minimaal** – Zwart/wit, veel witruimte
- **Confronterend** – Kort, scherp, geen validatie
- **Ritueel** – Pauzes, korte regels, stilte

## Scripts

```bash
npm run dev     # Development server
npm run build   # Production build
npm run start   # Production server
npm run lint    # ESLint check
npm test        # Run tests
```

## Licentie

Proprietary – OPSCHUDDING
