# Norsk kartleggingsprøve – Aftenskolen

React-app for CEFR-kartlegging av norsk som andrespråk.

## Lokal utvikling

1. Kopier `.env.example` til `.env` og legg inn din Anthropic API-nøkkel:
   ```
   cp .env.example .env
   ```
2. Installer avhengigheter:
   ```
   npm install
   ```
3. Start utviklingsserver:
   ```
   npm run dev
   ```

## Deploy til Vercel via GitHub

1. Push repoet til GitHub:
   ```
   git remote add origin https://github.com/DITT-BRUKERNAVN/REPO-NAVN.git
   git push -u origin main
   ```
2. Gå til [vercel.com](https://vercel.com) og logg inn
3. Klikk **Add New Project** og velg GitHub-repoet
4. Under **Environment Variables**: legg til `VITE_ANTHROPIC_API_KEY` med din nøkkel
5. Klikk **Deploy** – appen får en fast URL automatisk

## WordPress-integrasjon

Legg inn appen i WordPress med denne iframe-blokken:

```html
<iframe src="https://din-vercel-url.vercel.app" width="100%" height="950px" frameborder="0" style="border:none;"></iframe>
```

## Teknisk oversikt

- **React 18** + **Vite** (ingen ekstern state management)
- **29 flervalgsoppgaver** fordelt på Grunnopplæring → A1 → A2 → B1 → B2
- **Skriveoppgave** vurdert av `claude-sonnet-4-20250514`
- **Discord-webhook** sender resultater automatisk
- CEFR-nivå fastsettes som høyeste av flervalg og skriveoppgave
