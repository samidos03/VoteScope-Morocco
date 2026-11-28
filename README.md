# VoteScope Morocco

Mini-projet intégrateur, Programmation avancée, Master IA 2026-2027.

**Problématique :** quelles sont les principales caractéristiques qui influencent les élections législatives au Maroc (2016, 2021, 2026) ?

## Contenu du dépôt

| Dossier | Contenu |
|---|---|
| `app.py`, `pages/`, `components/`, `src/`, `config/` | Application Streamlit (en cours) |
| `notebooks/5_analyses_elections_maroc.ipynb` | Les 5 analyses : territoire, urbain/rural, géographie des partis, historique, random forest |
| `notebooks/analyse_electorale.ipynb` | Notebook d'analyse électorale |
| `data/raw/` | Données sources : Tafra 2016 et 2021, résultats 2026, régions, chômage, corps électoral |
| `data/processed/elections_maroc_general_2016_2026.xlsx` | Fichier général nettoyé (circonscriptions, communes, partis, régions, indicateurs) |
| `web/votescope-react/` | Site VoteScope (React + Vite + Tailwind) : 9 pages avec les données réelles |
| `presentation/site/` | Page de présentation déployée sur Vercel |
| `presentation/carte_votes_partis_regions.html` | Carte interactive des voix par parti et par région |
| `media/videos/` | Vidéo de Boujemaa (voix en darija) et vidéo explicative du système électoral |
| `media/voix/` | Script et enregistrement de la voix off |

## Lancer le notebook

```bash
pip install pandas numpy matplotlib seaborn scikit-learn openpyxl folium shapely
cd notebooks
jupyter notebook 5_analyses_elections_maroc.ipynb
```

Le notebook lit ses données dans `data/` (chemins relatifs au dossier `notebooks/`).

## Lancer le site VoteScope

```bash
cd web/votescope-react
npm install
npm run dev
```

Le site est aussi publié sur Figma Make (« VoteScope Morocco — Élections 2016-2026 »).

## Principaux résultats

- **Territoire :** en 2026, la participation est de 29 % dans les grandes villes, 43 % dans les autres provinces et 68 % dans les provinces du Sud.
- **Urbain / rural :** aux communales 2021, les communes rurales votent environ 20 points de plus que les urbaines (71 % contre 51 %).
- **Partis :** un vainqueur différent à chaque élection (PJD 125 sièges en 2016, RNI 102 en 2021, PAM 97 en 2026).
- **Historique :** la participation est stable d'une élection à l'autre (corrélation ≈ 0,8), mais le parti en tête a changé dans 57 circonscriptions sur 92 entre 2021 et 2026.

## Sources

- Ministère de l'Intérieur, [elections.ma](https://www.elections.ma)
- Association Tafra, résultats 2016 et 2021 par circonscription et par commune (licence CC BY 4.0)
- [listeselectorales.ma](https://www.listeselectorales.ma), corps électoral 2026
- HCP, taux de chômage
