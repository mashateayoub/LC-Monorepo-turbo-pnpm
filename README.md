# Monorepo pnpm + Turborepo

Un monorepo moderne utilisant **pnpm workspaces** et **Turborepo** pour orchestrer une bibliothèque de composants UI partagée et une application Vite React.

## 📁 Structure du Projet

```
LC-Monorepo/
├── packages/
│   ├── ui/                    # Bibliothèque de composants UI
│   │   ├── src/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   └── index.ts
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── tsup.config.ts
│   └── app/                   # Application Vite React
│       ├── src/
│       │   ├── App.tsx
│       │   ├── main.tsx
│       │   └── index.css
│       ├── index.html
│       ├── package.json
│       ├── vite.config.ts
│       └── tsconfig.json
├── pnpm-workspace.yaml
├── turbo.json
├── package.json
└── .gitignore
```

## 🚀 Installation

```bash
# Installer toutes les dépendances
pnpm install
```

## 📦 Packages

### `@monorepo/ui`
Bibliothèque de composants React avec TypeScript, bundlée avec **tsup**.

**Composants disponibles:**
- `Button` - Bouton avec variantes (primary, secondary, outline) et tailles (sm, md, lg)
- `Card` - Carte avec effet glassmorphism et animations hover

### `@monorepo/app`
Application Vite React qui consomme la bibliothèque `@monorepo/ui`.

## 🛠️ Scripts Disponibles

### Mode Développement
```bash
# Lance tous les packages en mode dev (UI lib en watch + Vite dev server)
pnpm dev
```

### Build
```bash
# Build tous les packages avec Turborepo
pnpm build
```

### Lint
```bash
# Vérifie les types TypeScript
pnpm lint
```

## 🎯 Fonctionnalités

- ✅ **pnpm workspaces** - Gestion efficace des dépendances
- ✅ **Turborepo** - Orchestration et cache des builds
- ✅ **TypeScript** - Typage strict pour tous les packages
- ✅ **Hot Module Replacement** - Rechargement instantané en dev
- ✅ **Composants partagés** - Réutilisation entre packages
- ✅ **Design moderne** - Gradients, glassmorphism, animations

## 🔧 Technologies

- **pnpm** - Gestionnaire de packages rapide et efficace
- **Turborepo** - Système de build pour monorepos
- **Vite** - Build tool ultra-rapide
- **React 18** - Bibliothèque UI
- **TypeScript** - Typage statique
- **tsup** - Bundler TypeScript basé sur esbuild

## 📝 Développement

Pour ajouter un nouveau composant à la bibliothèque UI:

1. Créer le composant dans `packages/ui/src/MonComposant.tsx`
2. L'exporter dans `packages/ui/src/index.ts`
3. L'utiliser dans l'app: `import { MonComposant } from '@monorepo/ui'`

Le hot reload fonctionne automatiquement grâce à Vite et pnpm workspaces!

## 🎨 Design System

L'application utilise un design system moderne avec:
- Palette de couleurs dark mode
- Typographie Inter (Google Fonts)
- Effets glassmorphism
- Animations et transitions fluides
- Gradients vibrants

---

**Créé avec ❤️ en utilisant pnpm, Turborepo, et Vite**
