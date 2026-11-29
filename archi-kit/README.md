# Archi-Kit — deux gardes a poser en 10 minutes

Deux fichiers tires du kit que je pose sur mes projets Next.js. Ils rendent deux erreurs d'architecture impossibles a commiter, que le code soit ecrit par toi ou par une IA.

| Fichier | Ce qu'il bloque |
|---|---|
| `eslint.config.mjs` | `process.env` lu ailleurs que dans `lib/env*.ts` · client base de donnees importe hors de `lib/` |
| `pre-commit` | Tout commit ou le lint ou la verification des types echoue |

Le principe est explique dans [methode.md](../methode.md), section 4.

## Installation

Prerequis : Next.js + TypeScript, ESLint 9 (config « flat »), dossier `lib/` a la racine.

```bash
# 1. Dependances
npm i -D eslint@9 typescript-eslint@8 @next/eslint-plugin-next typescript

# 2. Les deux fichiers
cp archi-kit/eslint.config.mjs <ton-projet>/eslint.config.mjs
mkdir -p <ton-projet>/.githooks
cp archi-kit/pre-commit <ton-projet>/.githooks/pre-commit
chmod +x <ton-projet>/.githooks/pre-commit
```

Dans le `package.json` du projet :

```json
{
  "scripts": {
    "lint": "eslint .",
    "type-check": "tsc --noEmit",
    "prepare": "git config core.hooksPath .githooks"
  }
}
```

Puis `npm run prepare` une fois. Le hook vit dans le repo (`.githooks/`), donc il suit le projet sur chaque machine apres un `npm install`.

## A adapter

- **`src/lib/` au lieu de `lib/`** : remplace les deux blocs `files` en bas du fichier ESLint.
- **Ta couche DB** : le `group` de `no-restricted-imports` vise Drizzle + postgres-js. Mets-y ton client (wrapper Supabase serveur, Prisma...).
- **`lib/env.ts`** : la regle suppose un module qui lit `process.env` une seule fois et exporte un objet type. Dix lignes suffisent ; ajoute `import "server-only"` en tete pour qu'il ne parte jamais cote client.

## Ordre de pose

1. **`npm run type-check` d'abord.** Un repo jamais controle cache souvent des erreurs de types. Purge-les avant d'activer le hook, sinon il bloque tout.
2. **App deja en ligne** : passe la regle `process.env` en `"warn"`, migre par lots, puis remets `"error"`.
3. **Teste le garde-fou lui-meme** : ajoute `const x = process.env.FOO` dans une page, tente un commit, verifie qu'il est refuse. Un controle jamais vu en echec ne prouve rien.

## Ce que ca donne

```
$ git commit -m "feat: page profil"
→ pre-commit : gardes d'archi
  • lint (frontieres process.env / acces DB)

app/page.tsx
  1:11  error  process.env interdit ici -> passe par `@/lib/env` (serveur) ou `@/lib/env.client` (public)  no-restricted-syntax
  2:1   error  'postgres' import is restricted from being used by a pattern. Acces DB reserve a lib/**  no-restricted-imports
```

Le commit n'existe pas, l'erreur non plus.
