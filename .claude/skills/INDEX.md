# Skills Index - AI Starter

Ce fichier est le catalogue de tous les skills disponibles. L'IA le lit en premier pour savoir quels skills utiliser.

## Skills Actifs (.claude/skills/)

### Design Intelligence
| Skill | Source | Description |
|-------|--------|-------------|
| `ui-ux-pro-max` | nextlevelbuilder | Design intelligence - 161 regles, 67 styles, 161 palettes, 57 fonts. Scripts Python. |
| `ui-ux-design-pro` | saifyxpro | Alternative - 150+ regles, 107 styles, 127 palettes. CLI Bun/Orama. |
| `design-research` | local | Recherche visuelle et direction artistique avant build UI |
| `baseline-ui` | ibelick | Regles UI de base pour eviter le "AI slop" |
| `fixing-accessibility` | ibelick | Corrections accessibilite (ARIA, contraste, clavier) |
| `fixing-metadata` | ibelick | Corrections meta/SEO |
| `fixing-motion-performance` | ibelick | Optimisation animations |
| `cursor-design-rules/` | spencergoldade | Regles UX/UI/IA design (fichiers .mdc) |

### Platform Design Rules
| Skill | Source | Description |
|-------|--------|-------------|
| `web` | ehmo/platform-design-skills | WCAG 2.2 + regles web (450+) |
| `ios` | ehmo | Apple HIG iOS |
| `ipados` | ehmo | Apple HIG iPadOS |
| `macos` | ehmo | Apple HIG macOS |
| `watchos` | ehmo | Apple HIG watchOS |
| `visionos` | ehmo | Apple HIG visionOS |
| `tvos` | ehmo | Apple HIG tvOS |
| `android` | ehmo | Material Design 3 |
| `vercel-web-design` | vercel-labs | Vercel web design guidelines |

### Pipeline Orchestration
| Skill | Description |
|-------|-------------|
| `planning-with-files` | Orchestrateur central par defaut pour toute tache non triviale |
| `design-research` | Worker de recherche visuelle et de direction artistique avant build |
| `fe-design-pipeline` | Worker de generation frontend pilote par le plan actif |
| `fe-visual-review` | Worker de review visuelle pilote par le plan actif |

### Marketing & CRO (34 skills)
| Skill | Description |
|-------|-------------|
| `copywriting` | Redaction copywriting |
| `page-cro` | Optimisation landing pages |
| `form-cro` | Optimisation formulaires |
| `signup-flow-cro` | Optimisation signup |
| `onboarding-cro` | Optimisation onboarding |
| `paywall-upgrade-cro` | Optimisation paywalls |
| `popup-cro` | Optimisation popups |
| `seo-audit` | Audit SEO |
| `programmatic-seo` | SEO programmatique |
| `pricing-strategy` | Strategie de prix |
| `launch-strategy` | Strategie de lancement |
| `paid-ads` | Publicite payee |
| `analytics-tracking` | Suivi analytics |
| `ab-test-setup` | Setup A/B tests |
| `ad-creative` | Creatifs publicitaires |
| `ai-seo` | SEO avec IA |
| `churn-prevention` | Prevention churn |
| `cold-email` | Email a froid |
| `competitor-alternatives` | Analyse concurrents |
| `content-strategy` | Strategie contenu |
| `copy-editing` | Edition copy |
| `customer-research` | Recherche clients |
| `email-sequence` | Sequences email |
| `free-tool-strategy` | Strategie outils gratuits |
| `lead-magnets` | Aimants a leads |
| `marketing-ideas` | Idees marketing |
| `marketing-psychology` | Psychologie marketing |
| `product-marketing-context` | Context produit marketing |
| `referral-program` | Programme parrainage |
| `revops` | Revenue operations |
| `sales-enablement` | Sales enablement |
| `schema-markup` | Schema.org markup |
| `site-architecture` | Architecture site |
| `social-content` | Contenu social |

## Vendor Sources (vendors/)

Librairies completement clonables pour reference :

| Dossier | Stars | Nb Skills | Meilleur pour |
|---------|-------|-----------|---------------|
| `antigravity-awesome-skills/` | 29k | 1,311+ | Librairie massive, tous domaines |
| `awesome-claude-skills/` | 50k | 30+ 78 SaaS | Integrations SaaS (Slack, Gmail, Jira...) |
| `awesome-claude-code/` | 35k | Liste | Hooks, slash-commands, orchestrateurs |
| `awesome-agent-skills/` | 13k | 1,000+ | Skills officiels Sentry, Expo, HF, etc. |
| `awesome-ui-libraries/` | - | 0 | Inspirations UI, librairies, templates, catalogues shadcn |
| `ui-ux-pro-max-skill/` | 56k | 1 | Design intelligence (scripts Python, CSV data) |
| `ui-ux-design-pro-skill/` | - | 1 | Design pro (CLI Bun, donnees JSON) |
| `ui-skills/` | - | 4 | Polish UI agent-built |
| `cursor-designer/` | - | 8+ | Regles design frontend |
| `platform-design-skills/` | - | 9 | Apple HIG + Material + WCAG |
| `agent-skills/` | - | 3+ | Vercel web design + React |
| `apple-design-skill/` | - | 1 | Apple HIG cross-platform |
| `marketingskills/` | 18k | 34 | CRO, SEO, copywriting, growth |
| `planning-with-files/` | 17k | 1 | Planning Manus persistant |

## Comment utiliser

1. **Flux par defaut**: Utiliser `planning-with-files` en premier pour ouvrir ou creer le plan actif
2. **Pour du beau non generique**: Utiliser `design-research` avant tout build UI
   `design-research` fonctionne sur deux rails: lecture de repos/code + references visuelles/flows
3. **Pour generer une app**: Utiliser ensuite `fe-design-pipeline` comme worker de build
4. **Pour un audit visuel**: Utiliser ensuite `fe-visual-review` comme worker de review
5. **Pour de la recherche visuelle / choix de librairies**: Consulter `vendors/awesome-ui-libraries/README.md`
6. **Pour du design system**: Utiliser `ui-ux-pro-max` ou `ui-ux-design-pro`
7. **Pour du polish UI**: Utiliser `baseline-ui` + `fixing-accessibility`
8. **Pour du marketing**: Utiliser les skills CRO/SEO/copywriting
9. **Pour un besoin niche**: Chercher dans `vendors/antigravity-awesome-skills/skills/`

## Architecture de Flux

- `planning-with-files` = orchestration, reprise de contexte, phases, journal de progression
- `design-research` = references visuelles, styleboard, anti-goals, choix de stack
- `fe-design-pipeline` = execution du build
- `fe-visual-review` = execution de l'audit visuel
- `vendors/planning-with-files/` = reference upstream, pas couche active du workflow local
