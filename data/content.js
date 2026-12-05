/**
 * Contenu du portfolio : c'est le SEUL fichier à modifier pour faire évoluer la page.
 *
 * Bilingue : un texte s'écrit soit en chaîne simple (identique en FR et EN, ex. un nom de techno),
 * soit en objet { fr: '...', en: '...' }. Si la version anglaise manque, le français s'affiche.
 *
 * - Ajouter un projet          → une entrée dans `projects` (ajouter `caseStudy` pour lui donner sa page)
 * - Ajouter une expérience     → une entrée dans `timeline` (la section « Parcours » apparaît dès la première entrée)
 * - Ajouter une certification  → une entrée dans `certifications`
 * - Une section vide n'est jamais affichée.
 *
 * Format JS (et non JSON) pour que la page s'ouvre aussi en local par double-clic, sans serveur.
 */
window.PORTFOLIO = {
  identity: {
    firstName: 'Malik',
    lastName: 'El Boazzati',
    role: { fr: 'AI Engineer à Montpellier', en: 'AI Engineer based in Montpellier, France' },
    /** URL d'une photo carrée. Laisser vide ('') pour ne pas afficher de photo. */
    photo: 'https://github.com/LeM9700.png?size=320',
    photoAlt: { fr: 'Portrait de Malik El Boazzati', en: 'Portrait of Malik El Boazzati' },
    links: [
      { label: 'GitHub', url: 'https://github.com/LeM9700' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/malik-el-boazzati-38733b372' }
    ]
  },

  /** Textes d'interface. */
  ui: {
    fr: {
      skip: 'Passer',
      loader: [['spec', 'cadrage métier'], ['plan', 'architecture et décisions'], ['exec', 'agents de dev'], ['audit', 'review humaine, tests CI']],
      onboardTitle: "Qu'est-ce qui vous amène ?",
      onboardText: "La page s'organise selon ce que vous cherchez. Vous pourrez changer à tout moment.",
      onboardSkip: 'Tout voir sans choisir',
      seeProjects: 'Voir les projets',
      replay: 'Rejouer',
      traceSuffix: 'trace illustrative',
      seeTrace: 'Voir la trace',
      seeCase: "Lire l'étude de cas",
      code: 'Code sur GitHub',
      privateCode: 'Code privé',
      contact: 'Contact',
      back: 'Retour au portfolio',
      caseContext: 'Le problème',
      caseApproach: 'Ce que j’ai construit',
      caseDecisions: 'Décisions techniques',
      caseChoice: 'Choix',
      caseWhy: 'Pourquoi',
      caseTradeoff: 'Ce que ça coûte',
      caseLimits: 'Limites connues et suite',
      caseStatus: 'État',
      caseTrace: 'Trace d’exécution',
      langSwitch: 'EN',
      langLabel: 'Switch to English',
      noJs: 'Contenu introuvable : vérifiez que data/content.js est bien chargé.'
    },
    en: {
      skip: 'Skip',
      loader: [['spec', 'business scoping'], ['plan', 'architecture and decisions'], ['exec', 'coding agents'], ['audit', 'human review, CI tests']],
      onboardTitle: 'What brings you here?',
      onboardText: 'The page adapts to what you are looking for. You can change it anytime.',
      onboardSkip: 'Show everything',
      seeProjects: 'See projects',
      replay: 'Replay',
      traceSuffix: 'illustrative trace',
      seeTrace: 'Show the trace',
      seeCase: 'Read the case study',
      code: 'Code on GitHub',
      privateCode: 'Private code',
      contact: 'Contact',
      back: 'Back to portfolio',
      caseContext: 'The problem',
      caseApproach: 'What I built',
      caseDecisions: 'Technical decisions',
      caseChoice: 'Choice',
      caseWhy: 'Why',
      caseTradeoff: 'What it costs',
      caseLimits: 'Known limits and next steps',
      caseStatus: 'Status',
      caseTrace: 'Execution trace',
      langSwitch: 'FR',
      langLabel: 'Passer en français',
      noJs: 'Content not found: check that data/content.js is loaded.'
    }
  },

  /** Profils de visiteur proposés à l'onboarding. `order` liste les clés de `sections`. */
  personas: {
    client: {
      choice: { fr: "J'ai un projet pour mon entreprise", en: 'I have a project for my company' },
      hint: { fr: 'Ce que je livre, comment je travaille', en: 'What I deliver, how I work' },
      label: { fr: 'Profil : entreprise', en: 'View: business' },
      intro: {
        fr: 'Je transforme un problème métier en outil qui tourne en production : application, back-office, automatisation par agents IA.',
        en: 'I turn a business problem into a tool that runs in production: apps, back-offices, automation with AI agents.'
      },
      order: ['projets', 'methode', 'domaines', 'parcours', 'stack'],
      focus: 'ostud'
    },
    tech: {
      choice: { fr: "Je recrute ou j'évalue un profil technique", en: "I'm hiring or assessing a technical profile" },
      hint: { fr: 'Architecture, décisions, rigueur', en: 'Architecture, decisions, rigor' },
      label: { fr: 'Profil : recrutement', en: 'View: hiring' },
      intro: {
        fr: 'Je conçois des systèmes où des agents LLM font du vrai travail métier : architecture multi-tenant, sécurité, validation humaine, observabilité.',
        en: 'I design systems where LLM agents do real business work: multi-tenant architecture, security, human review, observability.'
      },
      order: ['domaines', 'projets', 'parcours', 'methode', 'stack'],
      focus: 'kitchen'
    },
    dev: {
      choice: { fr: 'Je suis développeur', en: "I'm a developer" },
      hint: { fr: 'Code, stack, repos publics', en: 'Code, stack, public repos' },
      label: { fr: 'Profil : développeur', en: 'View: developer' },
      intro: {
        fr: 'FastAPI async, PostgreSQL multi-tenant, Flutter, agents Claude. Les repos publics sont liés à chaque projet.',
        en: 'Async FastAPI, multi-tenant PostgreSQL, Flutter, Claude agents. Public repos are linked from each project.'
      },
      order: ['projets', 'stack', 'methode', 'domaines', 'parcours'],
      focus: 'kitchen'
    }
  },

  /** Profil par défaut, avant tout choix ou avec « Tout voir sans choisir ». */
  defaultPersona: {
    label: { fr: 'Adapter la page', en: 'Tailor this page' },
    intro: {
      fr: "Je conçois des systèmes où des agents LLM font du vrai travail métier, et l'infrastructure qui les rend fiables en production.",
      en: 'I design systems where LLM agents do real business work, and the infrastructure that makes them reliable in production.'
    },
    order: ['projets', 'domaines', 'methode', 'parcours', 'stack'],
    focus: 'ostud'
  },

  /** Titres des sections, utilisés aussi pour la navigation. */
  sections: {
    projets: {
      nav: { fr: 'Projets', en: 'Projects' },
      title: { fr: 'Projets phares', en: 'Featured projects' },
      lead: {
        fr: "Des produits en production ou prêts à l'être, avec leurs choix d'architecture. Chaque projet a son étude de cas.",
        en: 'Products in production or ready for it, with their architecture choices. Each project has its own case study.'
      }
    },
    domaines: {
      nav: { fr: 'Domaines', en: 'Expertise' },
      title: { fr: 'Ce que je construis', en: 'What I build' },
      lead: { fr: 'Trois terrains, un même objectif : un système qui tient en production, pas une démo.', en: 'Three areas, one goal: a system that holds up in production, not a demo.' }
    },
    methode: {
      nav: { fr: 'Méthode', en: 'Method' },
      title: { fr: 'Comment je travaille', en: 'How I work' },
      lead: { fr: 'Les agents écrivent une large part du code. Les décisions et la validation restent humaines.', en: 'Agents write a large share of the code. Decisions and approval stay human.' }
    },
    parcours: {
      nav: { fr: 'Parcours', en: 'Background' },
      title: { fr: 'Parcours', en: 'Background' },
      lead: { fr: "Les étapes qui m'ont amené ici.", en: 'How I got here.' }
    },
    stack: {
      nav: 'Stack',
      title: { fr: 'Stack et certifications', en: 'Stack and certifications' },
      lead: { fr: "Les outils que j'utilise en production, pas une liste de tout ce que j'ai essayé.", en: 'The tools I use in production, not a list of everything I have tried.' }
    }
  },

  projects: [
    {
      id: 'ostud',
      name: "Ô'Stud",
      kind: { fr: 'Plateforme de réservation entre artistes et studios', en: 'Booking platform connecting artists and studios' },
      state: { fr: 'En production, App Store et Play Store', en: 'Live on the App Store and Google Play' },
      live: true,
      tags: ['Flutter', 'React', 'FastAPI', 'PostgreSQL', 'Claude', 'Stripe'],
      points: [
        { fr: 'App mobile publiée sur les deux stores, back-office React, API FastAPI.', en: 'Mobile app live on both stores, React back-office, FastAPI backend.' },
        { fr: 'Pipeline de sourcing des studios : Google Places, lecture des sites, extraction structurée par Claude.', en: 'Studio sourcing pipeline: Google Places, website reading, structured extraction with Claude.' },
        { fr: 'Validation admin obligatoire avant publication, plafond de budget API, opt-out respecté à chaque relance.', en: 'Mandatory admin review before publishing, API budget cap, opt-outs honored on every re-run.' },
        { fr: 'Recherche plein texte PostgreSQL avec index GIN et unaccent.', en: 'PostgreSQL full-text search with GIN indexes and unaccent.' }
      ],
      repo: null,
      trace: {
        title: { fr: "Sourcing d'un studio par agent", en: 'Sourcing a studio with an agent' },
        steps: [
          { k: 'source', v: { fr: 'Google Places, zone Hérault et Gard', en: 'Google Places, Hérault and Gard area' } },
          { k: 'fetch', v: { fr: 'lecture du site du studio', en: "reading the studio's website" } },
          { k: 'extract', v: { fr: 'Claude : tarifs, matériel, réseaux → JSON', en: 'Claude: prices, gear, socials → JSON' } },
          { k: 'validate', v: { fr: 'contrôle de schéma, dédoublonnage', en: 'schema check, deduplication' } },
          { k: 'budget', v: { fr: "plafond d'appels API respecté", en: 'API call budget respected' } },
          { k: 'review', v: { fr: 'validation admin requise', en: 'admin approval required' }, human: true },
          { k: 'publish', v: { fr: 'fiche publiée, réclamable par le studio', en: 'listing published, claimable by the studio' } }
        ],
        foot: { fr: "L'agent propose, un humain valide. Aucune fiche n'est publiée sans relecture.", en: 'The agent proposes, a human approves. No listing goes live without review.' }
      },
      caseStudy: {
        context: {
          fr: "Une plateforme de réservation ne vaut que par son offre. Ô'Stud avait des artistes inscrits, mais pas assez de studios : le goulot d'étranglement était côté offre. Démarcher les studios un par un ne passait pas à l'échelle.",
          en: "A booking platform is only as good as its supply. Ô'Stud had artists signing up but not enough studios: the bottleneck was on the supply side. Reaching out to studios one by one did not scale."
        },
        approach: [
          { fr: 'Un pipeline qui repère les studios via Google Places, lit leur site et en extrait une fiche structurée avec Claude (tarifs, matériel, réseaux publics).', en: 'A pipeline that finds studios through Google Places, reads their website and extracts a structured listing with Claude (prices, gear, public socials).' },
          { fr: 'Des fiches pré-remplies que le studio peut réclamer, avec un parcours d’onboarding dédié et tout modifiable.', en: 'Pre-filled listings that the studio can claim, with a dedicated onboarding flow where everything stays editable.' },
          { fr: 'Un script CLI avec mode --dry-run pour lancer un pilote contrôlé avant toute écriture en base.', en: 'A CLI script with a --dry-run mode to run a controlled pilot before writing anything to the database.' }
        ],
        decisions: [
          {
            title: { fr: 'Validation humaine obligatoire', en: 'Mandatory human review' },
            choice: { fr: 'Chaque fiche et chaque réclamation passent par une validation admin, avec une alerte en temps réel.', en: 'Every listing and every claim goes through admin approval, with a real-time alert.' },
            why: { fr: 'Une fiche fausse publiée au nom d’un studio coûte plus cher en confiance que le temps de relecture.', en: "A wrong listing published under a studio's name costs more trust than the review time." },
            tradeoff: { fr: 'Le débit dépend de ma disponibilité. Un indicateur de confiance (email qui correspond au domaine du studio) accélère la décision.', en: 'Throughput depends on my availability. A trust signal (email matching the studio’s domain) speeds up the decision.' }
          },
          {
            title: { fr: 'Données Google affichées en direct', en: 'Google data displayed live' },
            choice: { fr: 'Pour les studios sans site, seul l’identifiant Google est stocké. Nom, adresse et photos sont affichés en direct, avec attribution.', en: 'For studios without a website, only the Google place ID is stored. Name, address and photos are displayed live, with attribution.' },
            why: { fr: 'Rester dans les conditions d’utilisation de Google Places, qui limitent la mise en cache de leurs données.', en: "Stay within Google Places terms, which restrict caching of their data." },
            tradeoff: { fr: 'Un appel API par affichage : masques de champs, cache court et plafond de budget pour contenir le coût.', en: 'One API call per display: field masks, short-lived cache and a budget cap keep the cost in check.' }
          },
          {
            title: { fr: 'Relances sans écraser le travail humain', en: 'Re-runs never overwrite human work' },
            choice: { fr: 'Une nouvelle exécution ne met à jour que les fiches non réclamées. Les fiches réclamées ou retirées ne sont jamais touchées.', en: 'A new run only updates unclaimed listings. Claimed or opted-out listings are never touched.' },
            why: { fr: 'Le pipeline doit pouvoir tourner régulièrement sans risque pour les studios déjà inscrits.', en: 'The pipeline must be able to run regularly without risk to studios already on board.' },
            tradeoff: { fr: 'Une fiche réclamée peut devenir moins à jour que la source : c’est au studio de la maintenir.', en: 'A claimed listing can drift from the source: keeping it current is up to the studio.' }
          }
        ],
        limits: [
          { fr: 'Pilote limité aux studios de musique de Montpellier avant d’élargir à l’Hérault et au Gard.', en: 'Pilot limited to music studios in Montpellier before expanding to Hérault and Gard.' },
          { fr: 'Pas encore de chiffres de conversion : le pipeline doit d’abord tourner sur le pilote.', en: 'No conversion figures yet: the pipeline first needs to run on the pilot.' }
        ],
        status: { fr: 'App en production. Pipeline de sourcing en phase pilote.', en: 'App in production. Sourcing pipeline in pilot phase.' }
      }
    },
    {
      id: 'kitchen',
      name: 'api-kitchen',
      kind: { fr: 'Backend SaaS multi-tenant pour la restauration', en: 'Multi-tenant SaaS backend for restaurants' },
      state: { fr: 'Repo public', en: 'Public repo' },
      live: false,
      tags: ['FastAPI', 'SQLAlchemy 2 async', 'PostgreSQL', 'Redis', 'MongoDB', 'Stripe Connect', 'arq'],
      points: [
        { fr: 'Isolation des données par schéma PostgreSQL, migrations Alembic appliquées à chaque tenant.', en: 'Data isolation with one PostgreSQL schema per tenant, Alembic migrations applied to every tenant.' },
        { fr: 'JWT, refresh tokens révocables, MFA TOTP pour les rôles admin, rate limiting.', en: 'JWT, revocable refresh tokens, TOTP MFA for admin roles, rate limiting.' },
        { fr: 'Worker asynchrone séparé, notifications temps réel via Redis pub/sub.', en: 'Separate async worker, real-time notifications through Redis pub/sub.' },
        { fr: 'Test de charge k6, probes liveness et readiness, runbook de rollback.', en: 'k6 load test, liveness and readiness probes, rollback runbook.' }
      ],
      repo: 'https://github.com/LeM9700/api-kitchen',
      trace: {
        title: { fr: "Une commande, de l'API à la cuisine", en: 'An order, from API to kitchen' },
        steps: [
          { k: 'request', v: 'POST /orders' },
          { k: 'tenancy', v: { fr: 'résolution du tenant → schéma dédié', en: 'tenant resolved → dedicated schema' } },
          { k: 'auth', v: { fr: 'JWT vérifié, rôle autorisé', en: 'JWT verified, role allowed' } },
          { k: 'limit', v: { fr: 'rate limiting ok', en: 'rate limit ok' } },
          { k: 'payment', v: { fr: 'Stripe Connect, paiement du restaurant', en: "Stripe Connect, restaurant's payment" } },
          { k: 'worker', v: { fr: 'job asynchrone : stock, notification', en: 'async job: stock, notification' } },
          { k: 'realtime', v: { fr: 'Redis pub/sub → écran cuisine', en: 'Redis pub/sub → kitchen display' } }
        ],
        foot: { fr: "Chaque restaurant a son propre schéma PostgreSQL : l'isolation se fait dans la base, pas seulement dans le code applicatif.", en: 'Each restaurant has its own PostgreSQL schema: isolation lives in the database, not only in application code.' }
      },
      caseStudy: {
        context: {
          fr: 'Les restaurants indépendants jonglent entre caisse, prise de commande, stock et paiement, souvent avec des outils qui ne se parlent pas. L’objectif : un seul backend, partagé par de nombreux restaurants, sans qu’aucun ne puisse voir les données d’un autre.',
          en: 'Independent restaurants juggle POS, ordering, stock and payments, often with tools that do not talk to each other. The goal: one backend shared by many restaurants, without any of them ever seeing another’s data.'
        },
        approach: [
          { fr: 'Une API FastAPI async organisée par modules métier : catalogue, commandes, paiements, stock, fidélité, promotions, livraison.', en: 'An async FastAPI service organized by business module: catalog, orders, payments, stock, loyalty, promotions, delivery.' },
          { fr: 'Paiements via Stripe Connect, pour que chaque restaurant soit payé directement.', en: 'Payments through Stripe Connect, so each restaurant gets paid directly.' },
          { fr: 'Un worker séparé pour les emails, les alertes de stock, les agrégations et les tâches planifiées.', en: 'A separate worker for emails, stock alerts, aggregations and scheduled jobs.' },
          { fr: 'Des apps Flutter côté client et côté staff, chacune dans son repo (app-client-kitchen, app-kitchen-admin-staff).', en: 'Flutter apps for customers and staff, each in its own repo (app-client-kitchen, app-kitchen-admin-staff).' }
        ],
        decisions: [
          {
            title: { fr: 'Un schéma PostgreSQL par restaurant', en: 'One PostgreSQL schema per restaurant' },
            choice: { fr: 'Chaque tenant a son schéma (tenant_{slug}). Les migrations Alembic bouclent sur tous les tenants.', en: 'Each tenant has its own schema (tenant_{slug}). Alembic migrations loop over every tenant.' },
            why: { fr: 'Entre une base par client (coûteux) et une colonne tenant_id filtrée par RLS (un oubli suffit à fuiter), le schéma dédié isole dans la base tout en gardant une seule instance.', en: 'Between one database per client (expensive) and a tenant_id column filtered by RLS (one miss and data leaks), a dedicated schema isolates in the database while keeping a single instance.' },
            tradeoff: { fr: 'Les migrations prennent plus de temps à mesure que les tenants s’ajoutent, et les requêtes transverses demandent un traitement à part.', en: 'Migrations take longer as tenants grow, and cross-tenant queries need separate handling.' }
          },
          {
            title: { fr: 'MongoDB pour les statistiques', en: 'MongoDB for statistics' },
            choice: { fr: 'Les statistiques sont précalculées par le worker et stockées dans MongoDB, à côté de PostgreSQL.', en: 'Statistics are precomputed by the worker and stored in MongoDB, alongside PostgreSQL.' },
            why: { fr: 'Les tableaux de bord ne doivent pas faire d’agrégations lourdes sur la base transactionnelle aux heures de service.', en: 'Dashboards must not run heavy aggregations on the transactional database during service hours.' },
            tradeoff: { fr: 'Une base de plus à opérer, et des statistiques légèrement différées.', en: 'One more database to operate, and slightly delayed statistics.' }
          },
          {
            title: { fr: 'Migrations qui refusent de détruire', en: 'Migrations that refuse to destroy' },
            choice: { fr: 'Les migrations sensibles sont additives et refusent un downgrade destructif.', en: 'Sensitive migrations are additive and refuse a destructive downgrade.' },
            why: { fr: 'Un rollback applicatif ne doit jamais effacer des données de restaurants en production.', en: 'An application rollback must never wipe restaurant data in production.' },
            tradeoff: { fr: 'Le retour arrière suit une procédure écrite dans le runbook au lieu d’une simple commande.', en: 'Rolling back follows a written runbook procedure instead of a single command.' }
          }
        ],
        limits: [
          { fr: 'Le test de charge k6 établit une baseline de latence (p95), pas encore un test de rupture.', en: 'The k6 load test sets a latency baseline (p95), not yet a breaking-point test.' },
          { fr: 'Prochaine étape : CI GitHub Actions avec badge, et ADR versionnées dans le repo.', en: 'Next step: GitHub Actions CI with a badge, and ADRs versioned in the repo.' }
        ],
        status: { fr: 'Backend complet, documenté module par module, avec runbook et politique de confidentialité.', en: 'Complete backend, documented module by module, with a runbook and a privacy policy.' }
      }
    },
    {
      id: 'luna',
      name: 'luna-bot',
      kind: { fr: 'Agent conversationnel à mémoire long terme', en: 'Conversational agent with long-term memory' },
      state: { fr: 'Repo public', en: 'Public repo' },
      live: false,
      tags: ['FastAPI', 'LangChain', 'Node.js', 'PostgreSQL', 'Stripe'],
      points: [
        { fr: 'Mémoire à deux niveaux : historique de session et résumés persistants réinjectés dans le contexte.', en: 'Two-level memory: session history plus persistent summaries injected back into context.' },
        { fr: "Bot Telegram en Node.js découplé de l'API Python.", en: 'Node.js Telegram bot decoupled from the Python API.' },
        { fr: 'Abonnement Stripe piloté par webhooks, activation et résiliation automatiques.', en: 'Stripe subscription driven by webhooks, with automatic activation and cancellation.' }
      ],
      repo: 'https://github.com/LeM9700/luna-bot',
      trace: {
        title: { fr: 'Un message, avec mémoire', en: 'A message, with memory' },
        steps: [
          { k: 'message', v: { fr: 'Telegram → bot Node.js', en: 'Telegram → Node.js bot' } },
          { k: 'context', v: { fr: 'résumés mémoire chargés depuis PostgreSQL', en: 'memory summaries loaded from PostgreSQL' } },
          { k: 'chain', v: 'LangChain → LLM' },
          { k: 'reply', v: { fr: "réponse renvoyée à l'utilisateur", en: 'reply sent back to the user' } },
          { k: 'memory', v: { fr: 'résumé de session mis à jour', en: 'session summary updated' } }
        ],
        foot: { fr: 'La mémoire long terme est résumée, pas stockée en brut : le contexte reste court et le coût maîtrisé.', en: 'Long-term memory is summarized, not stored raw: context stays short and cost stays under control.' }
      },
      caseStudy: {
        context: {
          fr: 'Un agent conversationnel qui oublie tout entre deux sessions n’offre pas d’expérience suivie. Garder tout l’historique dans le contexte, en revanche, fait exploser le coût et la latence.',
          en: 'A conversational agent that forgets everything between sessions cannot offer a continuous experience. Keeping the full history in context, on the other hand, makes cost and latency explode.'
        },
        approach: [
          { fr: 'Un bot Telegram en Node.js qui ne gère que l’interface, et une API FastAPI qui porte la logique, la mémoire et la facturation.', en: 'A Node.js Telegram bot that only handles the interface, and a FastAPI service that owns logic, memory and billing.' },
          { fr: 'Une chaîne LangChain qui reçoit, à chaque message, les résumés de mémoire de l’utilisateur.', en: 'A LangChain pipeline that receives the user’s memory summaries with every message.' },
          { fr: 'Un abonnement Stripe dont l’état est piloté uniquement par les webhooks.', en: 'A Stripe subscription whose state is driven only by webhooks.' }
        ],
        decisions: [
          {
            title: { fr: 'Résumer plutôt que tout stocker', en: 'Summarize instead of storing everything' },
            choice: { fr: 'Historique brut en session, puis résumés persistants en PostgreSQL réinjectés à la session suivante.', en: 'Raw history during the session, then persistent summaries in PostgreSQL injected into the next one.' },
            why: { fr: 'Un contexte court garde des réponses rapides et un coût par message prévisible.', en: 'A short context keeps replies fast and the cost per message predictable.' },
            tradeoff: { fr: 'Un résumé perd des détails : certains faits précis peuvent disparaître.', en: 'A summary loses detail: some specific facts can get dropped.' }
          },
          {
            title: { fr: 'Les webhooks comme source de vérité', en: 'Webhooks as the source of truth' },
            choice: { fr: 'Le statut premium n’est activé ou retiré qu’à la réception des événements Stripe.', en: 'Premium status is only granted or removed when Stripe events arrive.' },
            why: { fr: 'Le retour du navigateur après paiement peut être falsifié ou ne jamais arriver.', en: 'The browser redirect after payment can be spoofed or never arrive.' },
            tradeoff: { fr: 'Quelques secondes de délai entre le paiement et l’accès.', en: 'A few seconds of delay between payment and access.' }
          }
        ],
        limits: [
          { fr: 'Le chiffrement protège le transport entre le bot et l’API. Ce n’est pas du chiffrement de bout en bout : le serveur traite les messages en clair.', en: 'Encryption protects transport between the bot and the API. It is not end-to-end encryption: the server processes messages in plain text.' },
          { fr: 'Prochaine étape : mémoire sémantique avec recherche vectorielle (pgvector) pour retrouver les souvenirs pertinents plutôt que tout résumer.', en: 'Next step: semantic memory with vector search (pgvector) to retrieve relevant memories instead of summarizing everything.' }
        ],
        status: { fr: 'Prototype fonctionnel, code public.', en: 'Working prototype, public code.' }
      }
    }
  ],

  domains: [
    {
      title: { fr: 'Agents et LLM', en: 'Agents and LLMs' },
      text: {
        fr: "Pipelines d'extraction par LLM (Claude) avec contrôles de schéma et validation humaine. Boucle de développement agentique spec, plan, exec, audit. Intégrations MCP.",
        en: 'LLM extraction pipelines (Claude) with schema checks and human review. Agentic development loop: spec, plan, exec, audit. MCP integrations.'
      }
    },
    {
      title: { fr: 'Backends SaaS', en: 'SaaS backends' },
      text: {
        fr: 'FastAPI async, isolation multi-tenant par schéma PostgreSQL, Stripe Connect, workers asynchrones, Redis pub/sub, observabilité et runbooks.',
        en: 'Async FastAPI, schema-per-tenant PostgreSQL isolation, Stripe Connect, async workers, Redis pub/sub, observability and runbooks.'
      }
    },
    {
      title: { fr: 'Produits', en: 'Products' },
      text: {
        fr: "Apps Flutter publiées sur App Store et Play Store, back-offices React et Next.js, du cadrage jusqu'à la mise en ligne.",
        en: 'Flutter apps live on the App Store and Google Play, React and Next.js back-offices, from scoping to launch.'
      }
    }
  ],

  method: {
    steps: [
      { title: { fr: 'Cadrage', en: 'Scoping' }, text: { fr: 'Le problème métier, les contraintes, ce qui compte en prod.', en: 'The business problem, the constraints, what matters in production.' }, human: true },
      { title: { fr: 'Spec et ADR', en: 'Spec and ADRs' }, text: { fr: 'Architecture en couches, décisions écrites.', en: 'Layered architecture, written decisions.' }, human: true },
      { title: { fr: 'Agents de dev', en: 'Coding agents' }, text: { fr: 'Implémentation pilotée, une PR par changement.', en: 'Guided implementation, one PR per change.' } },
      { title: 'Review', text: { fr: 'Je relis chaque PR. Les tests CI doivent passer.', en: 'I review every PR. CI tests must pass.' }, human: true },
      { title: 'Staging', text: { fr: 'Migrations et intégrations vérifiées.', en: 'Migrations and integrations verified.' } },
      { title: 'Production', text: { fr: 'Déploiement, probes, runbook de rollback.', en: 'Deployment, probes, rollback runbook.' } }
    ],
    note: {
      fr: 'Les étapes en doré sont les miennes : rien ne passe en production sans relecture humaine. Conventional commits, PR systématiques, documentation par module.',
      en: 'The gold steps are mine: nothing reaches production without human review. Conventional commits, PRs for every change, per-module documentation.'
    }
  },

  /**
   * Expériences et formations, de la plus récente à la plus ancienne.
   * Exemple : { period: { fr: '2024 - aujourd\'hui', en: '2024 - present' }, title: 'Fondateur', place: 'MWD, Montpellier', text: { fr: '...', en: '...' } }
   */
  timeline: [],

  stack: [
    { group: { fr: 'Langages', en: 'Languages' }, items: [{ name: 'Python' }, { name: 'TypeScript' }, { name: 'Dart' }, { name: 'Rust', note: { fr: 'en apprentissage', en: 'learning' } }] },
    { group: 'Frameworks', items: [{ name: 'FastAPI' }, { name: 'Next.js, React' }, { name: 'Flutter' }] },
    { group: { fr: 'Données', en: 'Data' }, items: [{ name: 'PostgreSQL' }, { name: 'Supabase', note: 'RLS, pgvector' }, { name: 'Redis' }, { name: 'MongoDB' }] },
    { group: { fr: 'IA', en: 'AI' }, items: [{ name: 'API Anthropic' }, { name: 'LangChain' }, { name: 'MCP' }] },
    { group: 'Infra', items: [{ name: 'Docker' }, { name: 'Railway' }, { name: 'GitHub Actions' }] }
  ],

  certifications: [
    { title: { fr: 'Titre professionnel Développeur Web et Web Mobile', en: 'French state certification: Web and Mobile Web Developer' } },
    { title: 'Google Cybersecurity Professional Certificate' }
  ],

  contact: {
    title: { fr: 'Un problème métier à automatiser ?', en: 'A business problem to automate?' },
    text: {
      fr: 'Je travaille avec des PME et des équipes produit, depuis Montpellier ou à distance. Décrivez le problème, je vous dis ce qui est faisable et à quel coût.',
      en: 'I work with small businesses and product teams, from Montpellier or remotely. Describe the problem and I will tell you what is feasible and at what cost.'
    },
    links: [
      { label: 'mwd-academy.fr', url: 'https://mwd-academy.fr' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/malik-el-boazzati-38733b372' },
      { label: 'GitHub', url: 'https://github.com/LeM9700' }
    ]
  },

  footer: {
    fr: 'Malik El Boazzati, fondateur de MWD. Page construite en HTML, CSS et JavaScript, sans framework.',
    en: 'Malik El Boazzati, founder of MWD. Built with plain HTML, CSS and JavaScript, no framework.'
  }
};
