# Comment je travaille avec Claude Code

Comment je me sers de Claude Code au quotidien pour livrer des projets Next.js / Supabase en solo.

L'idee de fond tient en une phrase : **je ne compte pas sur la bonne volonte de l'IA, je lui mets des garde-fous qui refusent le mauvais travail tout seuls.** Une regle ecrite dans un fichier, Claude finit par l'oublier. Un controle qui bloque le commit, non.

Les quatre memes briques reviennent partout :

| Brique | Role | Exemple |
|---|---|---|
| SPEC | Ecrire ce qu'on veut avant de coder | `BRAND.md`, plan de phase |
| ANCRE | Un fichier court relu a chaque session | `CLAUDE.md`, `AGENTS.md`, tokens de design |
| GARDE | Un controle automatique qui dit non | regle ESLint, hook pre-commit, revue design |
| KNOWLEDGE | Ce qu'on a appris, range pour resservir | liste d'erreurs recurrentes, references design |

---

## 1. Un CLAUDE.md global court

Mon `~/.claude/CLAUDE.md` fait moins de 100 lignes. Il est relu a chaque message, donc chaque ligne coute des tokens (l'unite de facturation de l'IA). Il contient seulement :

- **Qui je suis et ce que je vise** : 3 lignes. Ca oriente toutes les reponses (pour moi : chaque livrable doit aider a vendre).
- **Les operations risquees**, en regles dures (section 2).
- **Le routage** : quelle commande pour quelle taille de tache (section 3).
- **Le pipeline metier** : quel skill a quelle etape, de la prospection a la livraison.
- **Les principes agents** : ceux du `CLAUDE.md` de ce kit.

Il ne liste jamais les skills ou commandes installes : Claude Code charge deja leurs descriptions tout seul, les recopier serait payer deux fois.

## 2. Regles dures sur ce qui peut casser

Trois familles ou je n'accepte aucune initiative de l'IA :

- **Outils sans mode brouillon** (regie publicitaire, envoi d'emails, tout ce qui ecrit en direct chez un client) : proposer, attendre mon accord explicite, puis executer. Les modes autonomes ne s'y appliquent jamais.
- **Secrets** : jamais de cle en clair dans un fichier. Une variable `${NOM}` dans la config, la valeur dans le trousseau du systeme.
- **Production client** : pas de mise en ligne sans un build relance juste avant.

## 3. Une seule facon de lancer une tache

J'utilise GSD Core comme chef d'orchestre unique, pour ne pas avoir a choisir une methode a chaque fois :

| Taille de la tache | Commande |
|---|---|
| Correction d'une phrase | `/gsd-fast` |
| Tache isolee | `/gsd-quick` |
| Feature ou projet | `/gsd-new-project` puis discuter, planifier, executer, verifier, livrer |
| Code existant a reprendre | `/gsd-onboard` |
| Bug | `/gsd-debug` |
| Je ne sais plus ou j'en suis | `/gsd-next` |

L'etat du projet vit dans un dossier `.planning/` du repo. C'est la seule source de verite : une nouvelle session reprend la ou la precedente s'est arretee, sans que je reexplique.

Deux lois que je ne negocie pas :

- **Jamais « c'est fait » sans preuve fraiche** : une commande (test, build, requete) lancee juste avant.
- **Jamais de correction sans cause racine** : comprendre pourquoi ca casse d'abord.

Et une regle de test pragmatique : j'ecris le test avant le code seulement quand `expect(fonction(entree)).toBe(sortie)` est ecrivable (logique metier, API, calculs). Pas de test pour la mise en page ou la config.

## 4. Archi-Kit : l'architecture qui se defend toute seule

En reprenant plusieurs de mes projets, j'ai retrouve les memes erreurs partout : variables d'environnement lues n'importe ou, acces base de donnees depuis l'interface, routes d'ecriture sans verification d'identite. Je les ai corrigees une fois, puis j'ai fabrique un kit qui les rend impossibles a refaire.

Six pieces, posees **avant** les features :

1. **`AGENTS.md`** d'une quarantaine de lignes : les lois d'archi du projet, relues a chaque session.
2. **Deux regles ESLint** (l'outil qui relit le code automatiquement) : `process.env` interdit hors de `lib/env`, import de la base interdit hors de `lib/`.
3. **`lib/env.ts`** : toutes les variables d'environnement a un seul endroit, typees, avec une erreur claire si l'une manque.
4. **Un script `check-scoping`** : il repere les routes d'ecriture (POST, PUT, PATCH, DELETE) et les server actions sans controle d'identite.
5. **Un hook pre-commit** : lint + scoping + verification des types. Si l'un echoue, le commit est refuse.
6. **`.env.example`** : les noms des variables, jamais les valeurs.

Trois choses apprises en le deployant :

- **Verifier les types d'abord.** Un repo qui n'a jamais ete controle cache souvent des erreurs. Les purger avant d'activer le hook, sinon il bloque tout.
- **Sur une app deja en ligne, prevenir avant de bloquer.** La regle passe en avertissement, je migre par lots, puis je la durcis. On ne casse pas un cycle de livraison en cours.
- **Tester le garde-fou lui-meme.** J'introduis une violation expres et je verifie qu'elle est rejetee. Un controle jamais vu en echec ne prouve rien.

Pour une vitrine sans backend, une version legere suffit : `AGENTS.md` + la regle sur `process.env`.

Les pieces 2 et 5 sont publiees dans [archi-kit/](archi-kit/), pretes a poser.

## 5. Design Machine : interdire le deja-vu

Sans contrainte, une IA rend la moyenne de ce qu'elle a vu : police Inter, violet `#6366f1`, titre centre avec trois cartes en dessous. Le generique est son reglage par defaut. Je l'interdis par le process, sur le meme modele que l'Archi-Kit.

1. **`BRAND.md` avant le premier composant.** Dix a quinze lignes : positionnement en une phrase, trois adjectifs, la sensation recherchee, l'audience, les anti-references (« surtout pas comme X ») et une signature.
2. **Des references reelles.** Un fichier `REFERENCES.md` de sites reperes, classes par marche et par fonction. Il grossit a chaque projet.
3. **Plusieurs directions, jamais une seule.** Trois ou quatre pistes sous des angles imposes, puis un arbitrage sur quatre criteres : distinctif, adapte, vendeur, faisable. La premiere idee de l'IA est toujours la plus moyenne.
4. **La gagnante devient des tokens** : couleurs, polices, espacements, durees d'animation, commites dans le code. Chaque page en herite.
5. **Une signature par marque** : un element qu'on ne voit pas ailleurs (typo, grille, animation). Zero signature = generique.
6. **Une revue qui peut refuser.** `/design-review` avant toute mise en ligne. Echec = on refait, on ne livre pas.

Interdits en dur : Inter ou Roboto comme police de marque, violet SaaS par defaut, la structure titre + 3 cartes en premiere proposition, composants de librairie non retravailles sur une page publique, emojis a la place d'icones.

Le plus utile au quotidien : **rendre l'IA voyante.** Elle ne voit pas le resultat de son CSS. Je lance le site en local, je fais une capture d'ecran automatique, Claude la lit et se critique, puis corrige et recapture. Dix tours comme ca valent mieux qu'un aller-retour avec moi.

## 6. Des skills archives plutot qu'empiles

Chaque skill installe ajoute sa description au contexte de chaque session, qu'il serve ou non. J'en avais plus de cent ; j'en garde une quinzaine actifs pour mon metier.

Les autres dorment dans un dossier `skills-archive/` (cout : zero token), avec un index qui dit pour chacun **quand le reactiver**. Dans mon `CLAUDE.md`, une seule ligne : « propose la reactivation des qu'une tache correspond a l'index ». Reactiver = deplacer un dossier.

Tous les 30 jours, je fais le tri : un skill reactive deux fois redevient permanent, un declencheur qui ne sert plus est retire.

## 7. Ce qui coute vraiment des tokens

Ce ne sont pas les lectures de fichiers, ce sont les boucles de debug : l'IA essaie, echoue, relit, reessaie. D'ou tout ce qui precede :

- **Un garde-fou coute moins cher qu'un debug.** Une erreur refusee au commit ne devient jamais une session de recherche.
- **Des ancres courtes** : 40 lignes de regles relues a chaque fois valent mieux que 400 que l'IA survole.
- **Les grosses lectures partent chez un sous-agent** : il lit vingt fichiers et me rend dix lignes. Mon contexte principal reste leger.
- **Viser 50 % de contexte utilise, relancer une session au-dela de 70 %.** Passe ce seuil, les reponses se degradent.

---

## Par ou commencer

Dans cet ordre, du moins cher au plus rentable :

1. Un `CLAUDE.md` court avec tes regles dures (`claude-config/CLAUDE.md`).
2. La regle « jamais c'est fait sans preuve fraiche ».
3. Un hook pre-commit qui lance lint + verification des types (`archi-kit/`).
4. Un `BRAND.md` avant ton prochain site.
