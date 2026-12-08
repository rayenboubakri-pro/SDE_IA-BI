# 🧭 Strategic Decision Engine (SDE)

> Plateforme décisionnelle intelligente qui transforme des données économiques brutes en informations exploitables pour les investisseurs, les entreprises et les clients — combinant **Business Intelligence**, **développement Web** et **Intelligence Artificielle**.

Projet réalisé au sein de **VC LOW** (agence d'ingénierie digitale, Montplaisir – Tunis) du **06 juillet au 05 septembre 2026**.

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?logo=supabase&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![Power BI](https://img.shields.io/badge/Power%20BI-F2C811?logo=powerbi&logoColor=black)
![Talend](https://img.shields.io/badge/Talend-FF6D70?logo=talend&logoColor=white)
![Groq](https://img.shields.io/badge/Groq%20API-F55036)

---

## 📑 Sommaire

- [Présentation](#-présentation)
- [Architecture](#-architecture)
- [Partie BI — Investment Performance](#-partie-bi--dashboard-investment-performance)
- [Partie Web — Section Investisseur](#-partie-web--section-investisseur)
- [Services IA](#-services-et-intelligence-artificielle)
- [Base de données](#-base-de-données)
- [Stack technique](#-stack-technique)
- [Installation](#-installation)
- [Méthodologies](#-méthodologies)
- [Limites et perspectives](#-limites-connues-et-perspectives)
- [Équipe](#-équipe)

---

## 🎯 Présentation

Le SDE a pour vocation de :

- **Centraliser** des données économiques, régionales, sectorielles, d'investissement et ESG ;
- **Transformer** ces données en indicateurs fiables et comparables ;
- **Fournir** des analyses descriptives, diagnostiques et prédictives ;
- **Intégrer l'IA** à chaque niveau pour aider à la décision stratégique.

La plateforme s'adresse à trois profils :

| Profil | Fonctionnalités |
|---|---|
| **Investisseur** | Intelligence économique, évaluation de projets, veille, simulation de scénarios, carte économique |
| **Entreprise** | Prévisions IA, benchmark et calculateur ESG, Business Advisor, santé de l'entreprise, opportunités régionales |
| **Client** | Demande de devis digital avec estimation budgétaire |

---

## 🏗 Architecture

### Chaîne analytique

```
Raw Data  →  Transformation  →  Modèle dimensionnel  →  Mesures (KPI)  →  Restitution
(sources)    (Talend / ETL)      (faits + dimensions)    (DAX)             (Power BI / React)
```

### Les cinq axes de données

| Axe | Tables principales |
|---|---|
| 1 · Economic & Market Intelligence | `economic_raw`, `regional_raw`, `sector_raw`, `market_trends_raw` |
| 2 · Investment & Risk Intelligence | `investment_raw`, `investment_projects_raw`, `fdi_raw`, `risk_indicators_raw`, `esg_raw`, `financing_raw` |
| 3 · Competitive & Business Intelligence | `competitors_raw`, `competitor_news_raw`, `digital_presence_raw` |
| 4 · Strategic Forecasting & AI Analytics | `forecasting_dataset_raw`, `scenario_raw`, `forecast_results_raw` |
| 5 · Strategic Decision Engine | `recommendations_raw`, `swot_raw`, `ai_questions_raw`, `strategic_alerts_raw` |

### Sources de données

- **Nationales** : INS, BCT, FIPA, APII, BVMT, CEPEX, Open Data Tunisie
- **Internationales** : Banque Mondiale, FMI, OpenCorporates, Google Trends
- **Collecte** : APIs REST, fichiers CSV/Excel, scraping web, saisie manuelle

---

## 📊 Partie BI — Dashboard « Investment Performance »

Pipeline : **Talend** (ETL) → **PostgreSQL / Supabase** (stockage) → **Power BI** (modélisation et visualisation).

### Modèle dimensionnel

```
                 dim_date
                    │
 dim_project ── fact_investment ── dim_region
                 │          │
        dim_sector    dim_country_origin
```

`fact_investment` : `date_fk`, `project_fk`, `region_fk`, `sector_fk`, `country_origin_fk`, `investment_amount_MDT`, `expected_jobs`.

### Contenu du dashboard

- **Filtres** : type d'investissement, région, secteur, pays d'origine, année
- **5 KPI** : Total Investissement · Nombre de Projets · Coût par Emploi · Emplois Moyens · Taux de Concrétisation (avec variation vs N-1)
- **Visuels** : évolution investissement/emplois (2019–2026), répartition par région (donut), par secteur, Local vs IDE, pipeline des projets par statut

Statuts projets standardisés : *En Étude · Validés · En Cours · Terminés · Suspendus*.

### Traçabilité

`investment_projects_raw` → Talend → PostgreSQL → dimensions → `fact_investment` → mesures DAX → visuels

---

## 💻 Partie Web — Section Investisseur

Application **React + Vite** organisée en modules chargés à la demande (*lazy loading*), avec une barre d'onglets persistante.

| Module | Description |
|---|---|
| **Tableau de bord** | Accueil personnalisé, 4 indicateurs clés, fil d'activité, accès rapides, widget Assistant IA |
| **Intelligence Économique** | `DynamicChart` (5 types de graphiques + prédictions et intervalles de confiance), `SmartMap`, `NLPQuery` (questions en langage naturel), `AnomalyDetector`, filtres dynamiques, mode Live |
| **Évaluation de Projet** | Score /100 sur 5 axes pondérés + recommandations IA + historique |
| **Veille Économique** | Suivi des indicateurs tunisiens (inflation, PIB, taux directeur, IDE, BVMT…) avec liens vers les sources officielles |
| **Simulateur de Scénarios** | 12 paramètres économiques → prédictions sur 12 mois, 3 scénarios, analyse IA, métriques du modèle |
| **Carte Économique** | Analyse territoriale par gouvernorat (Leaflet) |

**Axes d'évaluation de projet** : Rentabilité financière (25 %) · Potentiel de marché (20 %) · Risques (20 %) · Impact socio-économique (20 %) · Faisabilité opérationnelle (15 %).

---

## 🤖 Services et Intelligence Artificielle

| Service | Rôle |
|---|---|
| `predictionService` | Prédictions économiques sur 12 mois (features : moyenne mobile, croissance, momentum, saisonnalité), 3 scénarios (optimiste 35 % · modéré 45 % · pessimiste 20 %), métriques MAE / RMSE / R² |
| `timeSeriesService` | Régression linéaire, lissage exponentiel, moyenne mobile, détection de saisonnalité, intervalles de confiance à 95 %, MAPE |
| `groqAnalysisService` | `analyzeTrends`, `analyzeRisks`, `generateRecommendations`, `comparativeAnalysis`, `generateCustomReport` |
| `groqService` | Communication avec l'API Groq (temperature 0.7, max tokens 1200, top_p 0.95), gestion des erreurs 401/404/429, attente de 30 s en cas de rate limit, fallback si l'API est indisponible |

> ℹ️ L'architecture « EconomicForecaster-v2 » (LSTM + Transformer + GAN) est déclarée par le service ; l'entraînement de vrais modèles ML fait partie des perspectives.

---

## 🗄 Base de données

**Supabase** (PostgreSQL, région Central EU – Frankfurt) avec un modèle en **constellation** :

- **3 tables de faits** : `fact_economy`, `fact_investment`, `fact_risk`
- **8 dimensions** : `dim_date`, `dim_indicator`, `dim_region`, `dim_sector`, `dim_risk_type`, `dim_source`, `dim_project`, `dim_country_origin`
- **Persistance IA** : `ai_questions_raw`, `project_evaluations`, `ai_recommendations`, `economic_predictions`, `esg_raw`

**Sécurité** : authentification Supabase avec rôles (investisseur, entreprise, client, administrateur), **Row Level Security**, HTTPS/TLS, secrets dans `.env`, sauvegardes automatiques.

---

## 🛠 Stack technique

| Domaine | Technologies |
|---|---|
| Frontend | React, JavaScript ES6+, Vite, Recharts, Leaflet, Lucide React, CSS-in-JS |
| Backend / données | Supabase, PostgreSQL |
| ETL | Talend (`tFileInputDelimited`, `tMap`, `tPostgresqlOutput`) |
| BI | Power BI (DAX) |
| IA | Groq API (LLM), algorithmes de séries temporelles |

---

## 🚀 Installation

### Prérequis

- Node.js 18+ et npm
- Un projet Supabase
- Une clé API Groq

### Lancement

```bash
git clone https://github.com/<utilisateur>/<depot>.git
cd <depot>
npm install
cp .env.example .env   # puis renseigner les variables
npm run dev
```

### Variables d'environnement

```env
VITE_SUPABASE_URL=https://<projet>.supabase.co
VITE_SUPABASE_ANON_KEY=<cle_anon>
VITE_GROQ_API_KEY=<cle_groq>
```

> ⚠️ Ne jamais committer le fichier `.env` (vérifier qu'il figure dans `.gitignore`).

### Structure du projet (indicative)

```
├── src/
│   ├── components/
│   │   └── investor/        # Tableau de bord, Intelligence Économique, Évaluation, Veille, Simulateur, Carte
│   ├── services/            # predictionService, timeSeriesService, groqAnalysisService, groqService…
│   └── lib/                 # client Supabase
├── bi/                      # Fichier Power BI (.pbix)
├── etl/                     # Jobs Talend
├── database/                # Scripts SQL (tables, RLS)
└── docs/                    # Rapport de stage
```

---

## 📐 Méthodologies

- **CRISP-DM** : compréhension, préparation et évaluation des données
- **Kimball Lifecycle** : conception du Data Warehouse et du modèle dimensionnel
- **Agile Scrum** : développement itératif de la section Investisseur (backlog, sprints, reviews, rétrospectives)

---

## 🔭 Limites connues et perspectives

**Limites actuelles**

- Affichage de certains KPI à corriger (taux de concrétisation en %, coût par emploi à recalculer, définition des emplois moyens)
- Unités monétaires à harmoniser (TND, K TND, MDT)
- Totaux à réconcilier avec les tables de faits

**Court terme** : tests unitaires, monitoring et logs · clé Groq derrière un proxy backend · exports PDF et partage

**Moyen terme** : entraînement de vrais modèles ML (LSTM, Prophet, XGBoost) · module ESG complet · Risk Intelligence dans les dashboards · alertes stratégiques automatiques

**Long terme** : outil collaboratif multi-utilisateurs · système prescriptif · intégration directe des sources externes (INS, BCT, FIPA) · déploiement en production

---

## 👥 Équipe

- **Rayen Boubakri** — BI (domaine Investissement), section Investisseur, services IA
- **Aycem Bougattaya**
- **Noursine Troudi**

Encadrement : **Mohamed Amine Abdellaoui**, Co-fondateur & CEO de VC LOW.

---

<p align="center">Projet réalisé chez <b>VC LOW</b> · Tunis · 2026</p>
