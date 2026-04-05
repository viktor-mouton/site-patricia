# Site Patricia Luce Lamia — Celestial Arbor

Site web professionnel pour Patricia Luce Lamia, naturopathe et guide holistique. Conçu à partir du système de design **Celestial Arbor** généré via Stitch (Google).

## Stack technique

| Outil | Version |
|-------|---------|
| React | 19 |
| Vite | 8 |
| Tailwind CSS | v4 |
| Framer Motion | 12 |

## Lancer le projet

```bash
npm install
npm run dev
```

Autres commandes :

```bash
npm run build    # Build de production
npm run preview  # Prévisualiser le build
npm run lint     # Lint ESLint
```

## Structure

```
src/
├── components/
│   ├── Nav.jsx          # Navigation fixe avec glassmorphisme au scroll
│   ├── Hero.jsx         # Section hero — portrait + texte + CTA
│   ├── Services.jsx     # 3 cartes : Naturopathie, Coaching de Vie, Retraites Nature
│   ├── About.jsx        # Présentation de Patricia
│   ├── Testimonial.jsx  # Citation client
│   ├── CTA.jsx          # Section contact avec formulaire
│   └── Footer.jsx       # Pied de page avec liens et icônes sociales
├── hooks/
│   └── useScrollReveal.js  # Hook d'animation au scroll (Framer Motion)
├── App.jsx
├── index.css            # Variables CSS, palette, utilitaires globaux
└── main.jsx
```

## Système de design — Palette lumineuse

| Rôle | Couleur |
|------|---------|
| Fond principal | `#f6fafe` |
| Texte principal | `#171c1f` |
| Texte secondaire | `#454652` |
| Texte subtil | `#76767f` |
| Accent teal (primaire) | `#376757` |
| Accent teal foncé | `#2d5247` |
| Accent menthe | `#baedd9` |
| Accent doré | `#cba72f` |
| Crème | `#ffdea5` |
| Surface carte | `rgba(255,255,255,0.9)` |
| Surface container | `#eaeef2` |

**Typographie :**
- Titres : `Noto Serif` (serif)
- Corps / labels : `Manrope` (sans-serif)

## Référence design

Projet Stitch : `18056678541133059709`
Écran de référence : *Patricia Luce Lamia - Accueil Lumineux (Photo mise à jour)* (`12f38813f2194a5482be84029bb9bfd1`)
