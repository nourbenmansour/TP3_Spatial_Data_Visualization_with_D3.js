# Déchets en déchèterie par département – Carte choroplèthe D3

Carte choroplèthe interactive réalisée avec D3.js pour le TP3 de visualisation de données spatiales (Master 2 IA). Elle montre l'évolution des tonnages de déchets DEEE collectés en déchèterie, par département, entre 2009 et 2021.

## Live Demo

[Ouvrir la Live Demo]https://nourbenmansour.github.io/TP3_Spatial_Data_Visualization_with_D3.js/, puis déplacer le curseur pour changer d'année et passer la souris sur un département pour voir son tonnage.

## Features

- Carte des départements de France métropolitaine (projection `d3.geoConicConformal`)
- Échelle de couleur calculée à partir des données (`d3.extent`)
- Curseur temporel : 2009, 2011, 2013, 2015, 2017, 2019, 2021 (la carte s'ouvre sur 2011, année de départ de l'énoncé)
- Tooltip avec le nom du département et le tonnage
- Légende des classes de couleur

## Structure du projet

- `index.html` : la page
- `style.css` : la mise en forme
- `script.js` : le code D3 (chargement, jointure, carte, tooltip, curseur)
- `SINOE14_TonnageDecheterieParTypeDechet.csv` : données ADEME
- `departements-version-simplifiee.geojson` : fond de carte (copie locale)

## Tech Stack

- HTML5
- CSS3
- JavaScript
- [D3.js v7](https://d3js.org/)

## Données

- [Tonnages en déchèterie par type de déchet et département (ADEME, SINOË)](https://www.data.gouv.fr/datasets/sinoe-r-tonnage-decheteries-par-type-de-dechet-et-departement)
- [Fond de carte GeoJSON des départements](https://github.com/gregoiredavid/france-geojson)

Le CSV écrit les décimales avec une virgule (`1358,45`) : le code la remplace par un point avant `parseFloat`.

## Run Locally

1. Cloner le repository
2. Ouvrir le dossier avec un serveur local (par exemple l'extension Live Server de VS Code, ou `python -m http.server` puis `http://localhost:8000`). Un simple double-clic sur `index.html` ne suffit pas, car le navigateur bloque le chargement du CSV.

## Auteurs

Nour Ben Mansour - M2 IA
