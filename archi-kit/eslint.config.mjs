import tseslint from "typescript-eslint";
import nextPlugin from "@next/eslint-plugin-next";

/**
 * ESLint comme garde d'ARCHITECTURE, pas comme linter de style.
 * Seules deux regles dures sont actives, pour ne pas noyer le signal
 * sous du bruit de style sur du code existant :
 *   1. `process.env` interdit hors lib/env*.ts  -> env centralisee et typee
 *   2. import du client DB interdit hors lib/** -> jamais de data dans une page ou un composant
 *
 * A adapter : les chemins `lib/` (ou `src/lib/`), et le `group` de la regle 2
 * selon ta couche DB (Drizzle, client Supabase serveur, Prisma...).
 */
export default tseslint.config(
  { linterOptions: { reportUnusedDisableDirectives: "off" } },
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "drizzle/**",
      "next-env.d.ts",
      "*.config.*", // next.config.ts, drizzle.config.ts, eslint.config.mjs
      "scripts/**", // scripts one-shot (migration, seed) : acces env brut legitime
    ],
  },
  {
    files: ["**/*.{ts,tsx}"],
    // Plugins DECLARES (pas actives) : rend valides les `eslint-disable` existants
    // (@next/next/*, @typescript-eslint/*) sans imposer leurs regles de style.
    plugins: {
      "@typescript-eslint": tseslint.plugin,
      "@next/next": nextPlugin,
    },
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: { ecmaVersion: "latest", sourceType: "module" },
    },
    rules: {
      // Sur une app deja en ligne : commence en "warn", migre par lots, puis passe en "error".
      "no-restricted-syntax": [
        "error",
        {
          selector: "MemberExpression[object.name='process'][property.name='env']",
          message:
            "process.env interdit ici -> passe par `@/lib/env` (serveur) ou `@/lib/env.client` (public). Cf AGENTS.md.",
        },
      ],
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["**/db/client", "postgres", "drizzle-orm/postgres-js"],
              message:
                "Acces DB reserve a lib/** (via lib/<feature>/{queries,actions}). Jamais dans une page ou un composant. Cf AGENTS.md.",
            },
          ],
        },
      ],
    },
  },
  // Seule couche autorisee a lire l'env brut.
  {
    files: ["lib/env.ts", "lib/env.client.ts"],
    rules: { "no-restricted-syntax": "off" },
  },
  // Couche data (lib/**) autorisee a importer le client DB.
  {
    files: ["lib/**/*.{ts,tsx}"],
    rules: { "no-restricted-imports": "off" },
  },
);
