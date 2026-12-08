
//  départements français métropolitains (GeoJSON)
const urlGeojson = "https://raw.githubusercontent.com/gregoiredavid/france-geojson/master/departements-version-simplifiee.geojson";
// ou
const fichierGeojson = "departements-version-simplifiee.geojson";

// tonnages en déchèterie par type de déchet et par département
const fichierCsv = "SINOE14_TonnageDecheterieParTypeDechet.csv";

const typeDechet = "DEEE";
const annees = ["2009", "2011", "2013", "2015", "2017", "2019", "2021"];

let anneeChoisie = "2011";
let json;

const w = 700;
const h = 580;

// Création du SVG
const svg = d3.select("#carte")
  .append("svg")
  .attr("width", w)
  .attr("height", h);

const carte = svg.append("g");

const legende = svg.append("g")
  .attr("transform", `translate(20, ${h - 120})`);


// PROJECTION

const projection = d3.geoConicConformal()
  .center([2.454071, 46.279229])
  .scale(2800)
  .translate([w / 2, h / 2]);

const path = d3.geoPath().projection(projection);



const color = d3.scaleQuantize()
  .range(["#deebf7", "#9ecae1", "#6baed6", "#3182bd", "#08519c"]);



const tooltip = d3.select("body")
  .append("div")
  .attr("id", "tooltip")
  .style("opacity", 0);



d3.csv(fichierCsv).then(data => {

  d3.json(urlGeojson)
    .catch(() => d3.json(fichierGeojson))
    .then(geo => {

      json = geo;

      for (let j = 0; j < json.features.length; j++) {
        json.features[j].properties.valeursParAnnee = {};
      }

      annees.forEach(annee => {

        const cleanData = data.filter(row =>
          row.L_TYP_REG_DECHET === typeDechet && row.ANNEE === annee
        );

        for (let j = 0; j < json.features.length; j++) {

          const codeDept = json.features[j].properties.code;
          const match = cleanData.find(row => row.C_DEPT === codeDept);

          json.features[j].properties.valeursParAnnee[annee] =
            match ? parseFloat(match.TONNAGE_T.replace(",", ".")) : 0;
        }
      });

      const toutesValeurs = [];

      json.features.forEach(departement => {
        annees.forEach(annee => {
          const valeur = departement.properties.valeursParAnnee[annee];
          if (valeur) {
            toutesValeurs.push(valeur);
          }
        });
      });

      color.domain(d3.extent(toutesValeurs));

      creerCarte();
      creerLegende();
      drawMap(anneeChoisie);
    });

}).catch(erreur => {

  console.error(erreur);

  d3.select("#carte")
    .append("p")
    .attr("class", "erreur")
    .text("Erreur de chargement : vérifiez que le fichier CSV est dans le même dossier que index.html "
      + "et que la page est ouverte via un serveur (http://).");
});



function creerCarte() {

  carte.selectAll("path")
    .data(json.features)
    .join("path")
    .attr("class", "departement")
    .attr("d", path)
    .style("fill", "#ccc")


    .on("mouseover", function(event, d) {

      const valeur = d.properties.valeursParAnnee[anneeChoisie];
      let texte = "n/d";

      if (valeur) {
        texte = valeur.toLocaleString("fr-FR", { maximumFractionDigits: 0 }) + " t";
      }

      tooltip
        .style("opacity", 1)
        .html("<strong>" + d.properties.nom + "</strong> : " + texte);

    })

    .on("mousemove", function(event) {

      tooltip
        .style("left", (event.pageX + 10) + "px")
        .style("top", (event.pageY - 15) + "px");

    })

    .on("mouseout", function() {

      tooltip
        .style("opacity", 0);

    });
}



function drawMap(annee) {

  anneeChoisie = annee;

  carte.selectAll("path")
    .data(json.features)
    .join("path")
    .transition()
    .duration(400)
    .style("fill", d => {
      const valeur = d.properties.valeursParAnnee[annee];
      return valeur ? color(valeur) : "#eee";
    });
}



function creerLegende() {

  const format = d => d.toLocaleString("fr-FR", { maximumFractionDigits: 0 });

  legende.append("text")
    .attr("class", "legende-texte")
    .attr("y", -8)
    .text("Tonnage (t)");

  color.range().forEach((couleur, i) => {

    const bornes = color.invertExtent(couleur);

    legende.append("rect")
      .attr("y", i * 18)
      .attr("width", 18)
      .attr("height", 14)
      .attr("fill", couleur);

    legende.append("text")
      .attr("class", "legende-texte")
      .attr("x", 26)
      .attr("y", i * 18 + 11)
      .text(format(bornes[0]) + " – " + format(bornes[1]));
  });

  legende.append("rect")
    .attr("y", 5 * 18)
    .attr("width", 18)
    .attr("height", 14)
    .attr("fill", "#eee")
    .attr("stroke", "#bbb");

  legende.append("text")
    .attr("class", "legende-texte")
    .attr("x", 26)
    .attr("y", 5 * 18 + 11)
    .text("pas de donnée");
}


// CURSEUR TEMPOREL

d3.select("#slider").on("input", function() {

  const annee = annees[this.value];

  d3.select("#annee-label").text(annee);

  if (json) {
    drawMap(annee);
  }
});
