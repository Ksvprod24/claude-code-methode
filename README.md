# Claude Code Starter Kit v2

Kit complet pour entrepreneurs et freelances qui utilisent Claude Code.
5 piliers, 53 prompts, battle-tested sur 11+ projets reels.

**Tu veux voir la methode plutot que les prompts ?** Lis [Comment je travaille avec Claude Code](02-build/ma-methode/comment-je-travaille.md) : garde-fous automatiques, Archi-Kit, Design Machine, gestion des skills et des tokens.

```
LAUNCH → BUILD → PROTECT → GROW → SCALE
  ↑                                  |
  └──────────────────────────────────┘
```

---

## Les 5 piliers

### 01-launch/ — Creer et lancer une marque

10 prompts sequentiels : naming → positionnement → identite visuelle → voix de marque → tagline → landing page → plan de lancement J-14 a J+7 → posts reseaux → emails de lancement → brand story.

### 02-build/ — Configurer Claude Code + developper

- **CLAUDE.md** de reference — principes agents, structure meta-prompt, techniques avancees
- **Ma methode** — Comment je travaille au quotidien : regles dures, routage des taches, Archi-Kit, Design Machine, skills archives
- **Guide skills** — Installation de Superpowers (14 skills), UI/UX Pro Max et GSD depuis leurs sources officielles, avec le cout en tokens de chacun
- **Templates** — Composants reutilisables (dark/light mode)

### 03-protect/ — Securiser au maximum

- **11 prompts d'audit** — OWASP Top 10, auth, API, Stripe, Supabase RLS, secrets, RGPD, serveur, incident, score global
- **Guide pentesting** — Comment engager des hackers ethiques (freelance → plateforme → bug bounty)
- **Checklist** — 40+ points a verifier avant chaque mise en production

### 04-grow/ — Acquerir des clients + creer du contenu

- **10 prompts acquisition** — ICP, cold email, LinkedIn, lead magnet, page de vente, objections, parrainage, SEO, page de prix, onboarding + upsell
- **5 prompts Instagram** — Audit → calendrier 30j → accroches → storytelling → viral
- **7 prompts Faceless Video** — Pipeline decision forcee : niche → topic → idea → angle → hook → script → draft

### 05-scale/ — Strategie business

10 meta-prompts BCG : diagnostic croissance, audit prix, positionnement, segmentation clients, SWOT chiffre, simulation financiere, canal d'acquisition, audit ops, roadmap 90j, pitch investisseur.

---

## Installation rapide

```bash
# Cloner
git clone https://github.com/Ksvprod24/claude-code-starter-kit.git
cd claude-code-starter-kit

# Sauvegarder ton CLAUDE.md actuel s'il existe, puis copier la config + les prompts
[ -f ~/.claude/CLAUDE.md ] && cp ~/.claude/CLAUDE.md ~/.claude/CLAUDE.md.bak-$(date +%F)
cp 02-build/claude-config/CLAUDE.md ~/.claude/CLAUDE.md
mkdir -p ~/.claude/templates ~/.claude/prompts
cp 02-build/templates/dark-light-toggle.md ~/.claude/templates/
cp -r 01-launch 03-protect 04-grow 05-scale ~/.claude/prompts/

# Installer les skills (lire le guide : sources officielles + cout en tokens selon ton abonnement)
cat 02-build/skills-guide/skills-install.md
```

Puis ouvre `~/.claude/CLAUDE.md` et remplis les sections « Qui je suis » et « Abonnement ».

## Abonnement Pro ou Max ?

Le kit marche avec les deux. Sur **Pro** (Sonnet, quota 5 h) : les prompts des piliers 01/03/04/05 et `/gsd-quick` suffisent largement. GSD complet et les sous-agents en parallele sont pour **Max**. Le guide skills detaille le cout de chaque outil.

## Comment utiliser les prompts

1. Ouvre le fichier du pilier qui t'interesse
2. Remplace les variables entre crochets `[VARIABLE]` par tes infos
3. Envoie chaque prompt a Claude dans l'ordre
4. Le resultat du prompt N sert d'input au prompt N+1

**Principe cle :** chaque prompt force UNE decision. Pas de listes de 10 options. Pas de "ca depend". Une seule recommandation actionnable.

## Structure meta-prompt (pour creer tes propres prompts)

```
CONTEXTE       — qui je suis, secteur, chiffres cles
TACHE          — ce que le prompt doit produire
EXEMPLE OUTPUT — exemple formate du resultat attendu
CONTRAINTES    — ce qui est interdit (reponses vagues, generalites)
CRITERES       — comment savoir si la reponse est bonne
UTILISATION    — l'action concrete declenchee par le resultat
```

## Arborescence

```
claude-code-starter-kit/
├── 01-launch/
│   └── brand-launch-prompts.md        # 10 prompts lancement marque
├── 02-build/
│   ├── claude-config/
│   │   └── CLAUDE.md                  # Config de reference
│   ├── ma-methode/
│   │   └── comment-je-travaille.md    # Ma methode au quotidien
│   ├── skills-guide/
│   │   └── skills-install.md          # Guide installation Superpowers + UI/UX Pro Max + GSD
│   └── templates/
│       └── dark-light-toggle.md       # Template dark/light mode
├── 03-protect/
│   ├── audit-prompts/
│   │   └── security-audit-prompts.md  # 11 prompts audit securite
│   ├── pentesting-guide/
│   │   └── pentesting-guide.md        # Guide complet pentesting
│   └── checklists/
│       └── security-checklist.md      # 40+ points pre-deploy
├── 04-grow/
│   ├── acquisition/
│   │   └── acquisition-prompts.md     # 10 prompts acquisition
│   └── content/
│       ├── instagram/
│       │   └── workflow-complet.md    # 5 prompts Instagram
│       └── faceless-video/
│           └── pipeline-court-format.md # 7 prompts faceless
├── 05-scale/
│   └── business-strategy-prompts.md   # 10 meta-prompts BCG
├── LICENSE                            # CC BY-NC 4.0
└── README.md
```

## Liens utiles

- [Claude Code](https://docs.anthropic.com/en/docs/claude-code/overview) — Documentation officielle
- [Superpowers Skills](https://github.com/obra/superpowers) — Skills workflow
- [GSD](https://github.com/open-gsd/gsd-core) — Framework projet complet
- [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) — Intelligence design

---

## Licence

[CC BY-NC 4.0](LICENSE). En clair :

- **Tu peux** utiliser et adapter ces prompts et cette methode pour tes propres projets, y compris ton activite pro.
- **Tu dois** citer la source (un lien vers ce repo) si tu repartages le kit ou une version adaptee.
- **Tu ne peux pas** revendre le kit, ni l'integrer dans une formation, un pack ou un produit payant, sans mon accord.

---

Cree par [@Ksvprod24](https://github.com/Ksvprod24) — battle-tested sur 11+ projets.
