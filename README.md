# Claude Code Starter Kit

Ma facon de travailler avec Claude Code pour livrer des projets Next.js / Supabase en solo, et les pieces que je reutilise d'un projet a l'autre.

L'idee de fond : je ne compte pas sur la bonne volonte de l'IA, je lui mets des garde-fous qui refusent le mauvais travail tout seuls. Une regle ecrite dans un fichier, Claude finit par l'oublier. Un controle qui bloque le commit, non.

## Ce qu'il y a dedans

| | Contenu | Pour quoi faire |
|---|---|---|
| [methode.md](methode.md) | La methode en 7 sections | Comprendre comment je m'en sers : regles dures, routage des taches, architecture auto-defendue, design anti-generique, gestion des skills et des tokens |
| [archi-kit/](archi-kit/) | Une config ESLint + un hook pre-commit | Deux gardes d'architecture a poser sur un projet Next.js en 10 minutes |
| [claude-config/CLAUDE.md](claude-config/CLAUDE.md) | Un `CLAUDE.md` global de depart | Base courte a adapter, moins de 100 lignes |
| [claude-config/skills-install.md](claude-config/skills-install.md) | Guide d'installation | Superpowers, UI/UX Pro Max et GSD Core depuis leurs sources officielles, avec le cout en tokens de chacun |
| [securite/](securite/checklist-avant-mise-en-ligne.md) | Checklist de 48 points | A derouler avant chaque mise en ligne (auth, API, Supabase RLS, Stripe, secrets) |
| [templates/](templates/dark-light-toggle.md) | Mode sombre / clair | Composant pret pour Next.js + Tailwind, et version HTML pur |

## Par ou commencer

1. Lis [methode.md](methode.md) : 5 minutes.
2. Pose l'[Archi-Kit](archi-kit/) sur un projet et provoque une violation pour voir le commit refuse.
3. Pique ce qui te sert dans le [`CLAUDE.md`](claude-config/CLAUDE.md).

```bash
git clone https://github.com/Ksvprod24/claude-code-starter-kit.git
```

## Ce qui n'est pas ici

La methode decrit l'Archi-Kit complet (6 pieces) et la Design Machine. Ce repo n'en publie qu'une partie : les deux gardes ESLint et le hook. Le reste (script de controle des routes sans auth, references design, commande de revue) est decrit en principe dans [methode.md](methode.md), pas fourni.

## Liens utiles

- [Claude Code](https://docs.anthropic.com/en/docs/claude-code/overview) — documentation officielle
- [Superpowers](https://github.com/obra/superpowers) — skills de workflow
- [GSD Core](https://github.com/open-gsd/gsd-core) — framework de gestion de projet
- [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) — base de connaissances design

## Licence

[CC BY-NC 4.0](LICENSE). En clair :

- **Tu peux** utiliser et adapter cette methode et ces fichiers pour tes propres projets, y compris ton activite pro.
- **Tu dois** citer la source (un lien vers ce repo) si tu repartages le kit ou une version adaptee.
- **Tu ne peux pas** revendre le kit, ni l'integrer dans une formation, un pack ou un produit payant, sans mon accord.

---

Cree par [@Ksvprod24](https://github.com/Ksvprod24).
