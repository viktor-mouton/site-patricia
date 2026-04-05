# CLAUDE.md — Instructions pour Claude Code

## Contexte du projet

Site web pour **Patricia Luce Lamia**, naturopathe et guide holistique basée à Ottawa. Toujours répondre et écrire les textes en **français**. Le projet utilise le système de design **Celestial Arbor** issu de Stitch.

- **Stitch project ID :** `18056678541133059709`
- **Écran de référence :** `12f38813f2194a5482be84029bb9bfd1` (Patricia Luce Lamia - Accueil Lumineux)
- **App React :** `/Users/viktor/Desktop/Projects/site-patricia/` (racine du projet, pas de sous-dossier)

## Stack

- **Vite + React 19** — pas de TypeScript
- **Tailwind CSS v4** — via `@import "tailwindcss"` dans `index.css`
- **Framer Motion** — animations d'entrée et de scroll
- Pas de router (site one-page avec ancres)

## Palette — Mode Lumineux (à respecter impérativement)

| Rôle | Valeur |
|------|--------|
| Fond | `#f6fafe` |
| Texte principal | `#171c1f` |
| Texte secondaire | `#454652` |
| Texte subtil | `#76767f` |
| Accent teal | `#376757` |
| Accent teal foncé | `#2d5247` |
| Accent menthe | `#baedd9` |
| Accent doré | `#cba72f` |
| Crème | `#ffdea5` |
| Surface container | `#eaeef2` |
| Surface carte | `rgba(255,255,255,0.9)` |
| Nav scrollée | `rgba(246,250,254,0.92)` |

Ne jamais utiliser les couleurs sombres de l'ancienne version (`#10141a`, `#dfe2eb`, `#b7c8de`, etc.).

## Typographie

- Titres / serif : `"Noto Serif", Georgia, serif`
- Corps / labels : `"Manrope", system-ui, sans-serif`

## Architecture des composants

```
Nav.jsx         — navigation fixe, glassmorphisme au scroll
Hero.jsx        — section pleine page, portrait Patricia + CTA
Services.jsx    — 3 cartes (Naturopathie, Coaching de Vie, Retraites Nature)
About.jsx       — présentation + portrait + citation
Testimonial.jsx — citation client unique (Hélène V.)
CTA.jsx         — formulaire de contact (Prénom, Nom, Contact, Message)
Footer.jsx      — liens + icônes sociales + copyright
```

## Conventions

- Styles inline React (`style={{}}`) — pas de classes Tailwind dans les composants
- Tailwind utilisé uniquement pour les utilitaires globaux dans `index.css` (`fixed`, `inset-0`, etc.)
- Les animations de scroll utilisent `useScrollReveal` (hook Framer Motion dans `src/hooks/`)
- Pas de curseur personnalisé — laisser le curseur OS par défaut
- Pas de StarField — incompatible avec le fond clair

## Sections et ancres

| Ancre | Composant |
|-------|-----------|
| `#hero` | Hero |
| `#services` | Services |
| `#about` | About |
| `#testimonials` | Testimonial |
| `#contact` | CTA |

## Images (URLs Google AIDA)

Les images sont hébergées sur `lh3.googleusercontent.com`. Ne pas les remplacer sans instruction explicite.

- **Portrait Patricia :** `ADBb0uh8J7LZ...` (utilisé dans Hero et About)
- **Nébuleuse hero :** `AB6AXuA_s3Jj...`
- **Galaxie (card coaching) :** `AB6AXuD4PPge...`
- **Cosmique (ancienne CTA) :** `AB6AXuANh2ss...`

## Récupérer le design Stitch

```
mcp__stitch__get_screen
  name: "projects/18056678541133059709/screens/12f38813f2194a5482be84029bb9bfd1"
  projectId: "18056678541133059709"
  screenId: "12f38813f2194a5482be84029bb9bfd1"
```
