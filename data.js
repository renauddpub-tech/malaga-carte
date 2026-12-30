// Séjour : 0 = sam. 2, 1 = dim. 3, 2 = lun. 4, 3 = mar. 5, 4 = mer. 6 (férié), 5 = jeu. 7, 6 = ven. 8, 7 = sam. 9 janvier 2027
const DAYS = [["sam.", 2], ["dim.", 3], ["lun.", 4], ["mar.", 5], ["mer.", 6], ["jeu.", 7], ["ven.", 8], ["sam.", 9]];
const F = "fermé", Q = "à confirmer";
const h = (all, ex = {}) => DAYS.map((_, i) => (i in ex ? ex[i] : all));
const LIBRE = "accès libre";
const N = "rien ce jour-là";

const CATS = {
  fetes: { n: "Fêtes de saison", i: "star", c: "#c2185b" },
  spectacle: { n: "Spectacles, concerts et sport", i: "ticket", c: "#2f36d6" },
  monument: { n: "Monuments", i: "castle-turret", c: "#7a4b2b" },
  musee: { n: "Musées", i: "palette", c: "#6d3fb0" },
  quartier: { n: "Marché, rues et street art", i: "storefront", c: "#8a6500" },
  nature: { n: "Plages et jardins", i: "tree-palm", c: "#3f6b1f" },
  vue: { n: "Points de vue", i: "binoculars", c: "#1f6fb5" },
  excursion: { n: "Excursions", i: "mountains", c: "#3b4252" },
  resto: { n: "Restaurants et tapas", i: "fork-knife", c: "#d0381f", food: 1 },
  plage: { n: "Restaurants de plage", i: "fish-simple", c: "#c25a00", food: 1 },
  bar: { n: "Bars et bodegas", i: "wine", c: "#7b1e3a", food: 1 },
  cafe: { n: "Cafés et churros", i: "coffee", c: "#007683", food: 1 },
  montaditos: { n: "100 Montaditos", i: "bread", c: "#f2b705", dark: 1, food: 1 },
  mercadona: { n: "Mercadona et dépannage", i: "shopping-cart", c: "#00875a" },
};

const P = [];
const add = (cat, n, ll, o) => P.push({ cat, n, ll, ...o });

/* ---------- Fêtes ---------- */
add("fetes", "Cavalcade des Rois mages", [36.7203, -4.4143], {
  a: "Ayuntamiento, Paseo del Parque, Alameda Principal, Puente de Tetuán, Puente de la Esperanza, Atarazanas, Puerta del Mar, Cortina del Muelle, cathédrale",
  d: "Le grand soir des fêtes espagnoles : les Rois mages défilent en char et lancent des bonbons à la foule.",
  h: h("pas de défilé", { 3: "départ à 18 h" }), t: "Gratuit",
  note: "Rassemblement dès 17 h 30 à l'Ayuntamiento. Le cortège passe deux fois sur l'Alameda et finit par une Épiphanie vivante sur les marches de la cathédrale. Rues coupées dans le centre : prévoyez de circuler à pied.",
  f: "En Espagne, ce sont les Rois mages qui apportent les cadeaux, dans la nuit du 5 au 6 janvier.",
  u: "https://www.malagahoy.es/malaga/cabalgata-reyes-magos-malaga-2027-horario-recorrido_0_2008806815.html" });
add("fetes", "Illuminations de la Calle Larios", [36.71967, -4.4216], {
  a: "Calle Marqués de Larios",
  d: "La grande rue piétonne sous une voûte lumineuse, avec un spectacle son et lumière trois fois par soir.",
  h: ["18 h 30, 20 h 30 et 22 h", "18 h 30, 20 h 30 et 22 h", "18 h 30, 20 h 30 et 22 h", "éclairage sans musique", "terminé", "terminé", "terminé", "terminé"],
  t: "Gratuit", note: "Dernier soir avec musique : lundi 4 janvier." });
add("fetes", "Projection sur la cathédrale", [36.7199, -4.4203], {
  a: "Plaza del Obispo", d: "Un spectacle d'images projeté sur la pierre de la cathédrale, à voir juste après la Calle Larios.",
  h: ["19 h, 20 h 30 et 22 h", "19 h, 20 h 30 et 22 h", "19 h, 20 h 30 et 22 h", "terminé", "terminé", "terminé", "terminé", "terminé"], t: "Gratuit" });
add("fetes", "Marché de Noël de Muelle Uno", [36.71683, -4.41367], {
  a: "Muelle Uno, port de Málaga", d: "Des stands d'artisanat et de cadeaux le long du port, au milieu des boutiques et des terrasses.",
  h: h("10 h–22 h"), t: "Entrée libre", note: "Ouvert jusqu'au 10 janvier.",
  u: "https://www.muelleuno.com/eventos/mercado-de-navidad-4/" });
add("fetes", "Le Jardin d'Oz, parcours lumineux", [36.7619, -4.4262], {
  a: "Jardin botanique La Concepción", d: "Une promenade nocturne illuminée dans le jardin botanique, sur le thème du Magicien d'Oz.",
  h: ["entrées 18 h 30–21 h 30", "entrées 18 h 30–21 h 30", "entrées 18 h 30–21 h 30", "entrées 18 h 30–21 h 30", "entrées 18 h 30–21 h 30", "terminé", "terminé", "terminé"],
  t: "Billet distinct du jardin, demi-tarif le 6", note: "Vérifiez les créneaux du soir choisi avant de monter : le jardin est au nord de la ville.",
  u: "https://tripslacosta.com/actividades/jardin-botanico-la-concepcion-malaga/" });

/* Autres rendez-vous de Noël et des Rois */
const PROG = "https://www.malaga.eu/export/sites/malagaeu/navidad/.galleries/DOCUMENTOS-Navidad/PROGRAMA-DE-NAVIDAD-2026-27.pdf";
const DISTR = "https://www.malaga.eu/visorcontenido/ANUDocumentDisplayer/180559/COMUNICADO.pdf";
add("fetes", "Cortège du Héraut royal", [36.7207, -4.4166], {
  a: "Départ de l'Alcazaba, arrivée à l'ancien hôpital San Julián", d: "Le messager des Rois mages traverse le centre à pied pour annoncer leur arrivée.",
  h: h(N, { 0: "départ à 17 h 30" }), t: "Gratuit", u: PROG });
add("fetes", "Facteur royal, Plaza de la Constitución", [36.72106, -4.422], {
  a: "Plaza de la Constitución", d: "Le facteur des Rois mages reçoit les lettres des enfants au cœur de la vieille ville.",
  h: h(N, { 0: "19 h–20 h", 1: "19 h–20 h", 2: "19 h–20 h" }), t: "Gratuit", u: PROG });
add("fetes", "Spectacles en plein air, Eduardo Ocón", [36.71932, -4.41552], {
  a: "Recinto Eduardo Ocón, Paseo del Parque", d: "Un spectacle familial par jour dans l'auditorium du parc : magie le 2, « Un rey muy poco mágico » le 3, « La mirada de Lino », inspiré de Picasso, le 4.",
  h: h(N, { 0: "12 h, magie", 1: "12 h, théâtre", 2: "12 h, théâtre" }), t: "Gratuit", note: "En espagnol. Le spectacle de magie est le plus simple à suivre sans parler la langue.",
  u: "https://www.malaga.eu/visorcontenido/ANUDocumentDisplayer/180539/COMUNICADO.pdf" });
add("fetes", "Crèche municipale", [36.72014, -4.41493], {
  a: "Patio de l'Ayuntamiento, Avenida de Cervantes 4", d: "Plus de 400 figurines dans le patio de l'hôtel de ville.",
  h: ["10 h–14 h, 17 h–21 h", "10 h–14 h, 17 h–21 h", "10 h–14 h, 17 h–21 h", "10 h–14 h, 17 h–21 h", "10 h–14 h, 17 h–21 h", "terminé", "terminé", "terminé"], t: "Gratuit",
  note: "Le soir du 5, la cavalcade part d'ici : passez plutôt le matin.", u: "https://www.malagahoy.es/malaga/belen-municipal-ayuntamiento-malaga_0_2008656721.html" });
add("fetes", "Crèche en pâte à modeler", [36.71718, -4.42317], {
  a: "Archivo Municipal, Alameda Principal 23", d: "Une crèche entièrement modelée en plastiline. Le facteur royal y passe aussi les 3 et 4 janvier, de 18 h à 21 h.",
  h: ["11 h–14 h, 18 h–21 h", "11 h–14 h, 18 h–21 h", "11 h–14 h, 18 h–21 h", "11 h–14 h", "terminé", "terminé", "terminé", "terminé"], t: "Gratuit",
  u: "https://www.malaga.eu/la-ciudad/agenda/detalle-actividad/index.html?id=150168" });
add("fetes", "Défilé des Rois du quartier Centro", [36.72668, -4.41565], {
  a: "Calle Altozano, Lagunillas, Compás de la Victoria", d: "Un défilé de quartier en journée, bien plus intime que la grande cavalcade, à deux pas de la Plaza de la Merced.",
  h: h("pas de défilé", { 1: "11 h–17 h" }), t: "Gratuit", u: DISTR });
add("fetes", "Grande cavalcade de l'Est", [36.72374, -4.34572], {
  a: "Départ Carretera de Olías 76, puis Avenida Juan Sebastián Elcano et Pintor Sorolla", d: "Cinq kilomètres le long des quartiers de plage, avec une fanfare d'environ 80 musiciens.",
  h: h("pas de défilé", { 2: "17 h, arrivée vers 20 h" }), t: "Gratuit", note: "Pas besoin d'aller au départ : le cortège traverse Pedregalejo et finit à l'église San Miguel de Miramar.", u: DISTR });
add("fetes", "Cavalcade de Cruz del Humilladero", [36.71323, -4.44334], {
  a: "Départ Calle Fernández Fermina", d: "Les Rois mages arrivent en hélicoptère, puis défilent en lançant plus de 10 000 kg de bonbons et de cadeaux.",
  h: h("pas de défilé", { 2: "à partir de 17 h" }), t: "Gratuit", u: DISTR });

/* ---------- Spectacles, concerts et sport ---------- */
add("spectacle", "Teatro Cervantes", [36.72468, -4.41827], {
  a: "Calle Ramos Marín", d: "Le grand théâtre à l'italienne de la ville. Ballet, musique de film en version symphonique, puis ouverture du Festival de théâtre.",
  h: [N, "20 h, concert du Nouvel An (complet)", "17 h, Viaje a Oz (famille)", "12 h, Viaje a Oz (famille)", "16 h 30 et 19 h 30, Casse-Noisette (Ballet de Kiev)", "20 h, John Williams et Hans Zimmer (orchestre)", "20 h, 53 domingos (théâtre)", "20 h, 53 domingos (théâtre)"],
  t: "Oz 15 €, ballet 18 à 54 €, orchestre 22 à 75 €, théâtre 12 à 36 €", note: "Le ballet et l'orchestre se suivent sans parler espagnol. Achetez sur le site du théâtre : la revente est bien plus chère.",
  u: "https://www.teatrocervantes.com/es/" });
add("spectacle", "Teatro Echegaray", [36.72147, -4.41929], {
  a: "Calle Echegaray 6", d: "Une petite salle du centre. Création de la pièce « Me volví para mirarla » pour le Festival de théâtre.",
  h: h(N, { 6: "20 h", 7: "20 h" }), t: "24 €", note: "En espagnol.",
  u: "https://malagadecultura.com/2026/12/21/el-festival-de-teatro-de-malaga-premiara-a-leonardo-sbaraglia-y-blanca-portillo/" });
add("spectacle", "Teatro del Soho", [36.71621, -4.42189], {
  a: "Calle Córdoba 13", d: "Théâtre, hommage au groupe Mecano, puis deux soirées de flamenco avec le chanteur Rancapino Chico et le danseur Farru, accompagné de Duquende.",
  h: ["19 h, Mujer en cinta de correr sobre fondo negro (théâtre)", N, "17 h et 20 h, Hija de la Luna (Mecano)", N, N, N, "20 h, Rancapino Chico (flamenco)", "20 h, Farru et Duquende (flamenco)"],
  t: "Mecano dès 25 €, flamenco dès 22,50 €", u: "https://teatrodelsoho.com/evento/flamenco-en-el-soho-2027/" });
add("spectacle", "Candlelight au musée Thyssen", [36.72135, -4.42312], {
  a: "Musée Carmen Thyssen, Calle Compañía 10", d: "Des concerts à la bougie dans un palais du centre, après la fermeture du musée.",
  h: h(N, { 6: "20 h 30, Hans Zimmer ; 22 h 15, Michael Jackson", 7: "20 h 30, Mecano ; 22 h 15, Hans Zimmer" }), t: "Dès 28 €", note: "Le prix varie selon la rangée. Réservation en ligne sur Fever.",
  u: "https://conciertosmalaga.com/noticias/conciertos-candlelight-navidad-malaga-2026-fechas-recintos-entradas" });
add("spectacle", "Candlelight à la Sala María Cristina", [36.72447, -4.42301], {
  a: "Calle Marqués de Valdecañas 2", d: "Un quatuor à cordes à la lueur des bougies, dans une salle de concert historique. Une heure de musique.",
  h: h(N, { 7: "17 h 45, Coldplay et Imagine Dragons ; 19 h 45, Queen vs ABBA" }), t: "Dès 14 €", u: "https://feverup.com/m/555765/fr" });
add("spectacle", "Teatro Flamenco Málaga", [36.72243, -4.42126], {
  a: "Calle Lazcano 5", d: "Chant, guitare et danse flamenca dans une petite salle à lustres et boiseries. Le spectacle dure une heure.",
  h: h("17 h, 18 h 30 et 20 h", { 0: "17 h, 18 h 30, 20 h et 21 h 30", 6: "17 h, 18 h 30, 20 h et 21 h 30", 7: "17 h, 18 h 30, 20 h et 21 h 30" }), t: "Environ 32 €", note: "Placement par ordre d'arrivée : venez 20 minutes avant.",
  u: "https://teatroflamencomalaga.com/fr" });
add("spectacle", "Kelipé, centre de flamenco", [36.72082, -4.42468], {
  a: "Calle Muro de Puerta Nueva 10", d: "Un tablao tenu par des artistes, en petit comité.",
  h: h("20 h", { 2: N, 3: N }), t: "Dès 28 €", note: "Confirmez la séance du 6 janvier, jour férié.", u: "https://tripslacosta.com/actividades/kelipe-flamenco-malaga/" });
const LIVE = "https://conciertosmalaga.com/conciertos-en-malaga/enero-2027";
add("spectacle", "La Cochera Cabaret", [36.69224, -4.45101], {
  a: "Avenida de los Guindos 19", d: "Une salle de concert et de cabaret. Le blues rock de Guadalupe Plata le vendredi, la pop de Sr. Chinarro le samedi.",
  h: h(N, { 6: "21 h, Guadalupe Plata", 7: "21 h, Sr. Chinarro" }), t: "15 € le 8, 18 € le 9", u: LIVE });
add("spectacle", "Sala París 15", [36.70471, -4.47649], {
  a: "Calle La Orotava 25", d: "La grande salle de concert de la zone industrielle. Rock indé avec Rufus T. Firefly, musique urbaine avec Funzo.",
  h: h(N, { 6: "21 h, Rufus T. Firefly", 7: "portes 20 h 30, Funzo à 21 h 30" }), t: "22,73 € le 8, 26 € le 9", note: "Loin du centre : prévoyez un taxi pour le retour.", u: LIVE });
add("spectacle", "La Trinchera", [36.70139, -4.46765], {
  a: "Calle Parauta 25", d: "Une salle de concert intime : Javi Crespo le vendredi, El Último Tributo le samedi.",
  h: h(N, { 6: "21 h, Javi Crespo", 7: "21 h, El Último Tributo" }), t: "Dès 20,99 € le 8", u: LIVE });
add("spectacle", "Basket : Unicaja, Bilbao", [36.68215, -4.45957], {
  a: "Palacio Martín Carpena, Calle Miguel de Mérida Nicolich 2", d: "Le club de basket de Málaga reçoit Surne Bilbao dans sa salle.",
  h: h("pas de match", { 0: "19 h 30" }), t: "Payant", u: "https://venta.unicajabaloncesto.com/es/proximos-partidos" });
add("spectacle", "Football : Málaga CF, Elche", [36.7342, -4.4266], {
  a: "Stade La Rosaleda, Paseo de Martiricos", d: "Un match de Liga dans le stade de la ville, au bord du Guadalmedina.",
  h: h("pas de match", { 1: "18 h 30" }), t: "Environ 45 € et plus en revente", note: "Regardez d'abord la billetterie officielle du club.", u: "https://www.malagahoy.es/malaga_cf/horarios-tv-jornada-18-primera_0_2008668847.html" });

/* ---------- Monuments ---------- */
add("monument", "Alcazaba", [36.72102, -4.41593], {
  a: "Calle Alcazabilla 2", d: "Palais-forteresse des gouverneurs musulmans : enceintes, patios et jardins au-dessus de la vieille ville.",
  h: h("9 h–18 h"), t: "7 €, ou 10 € avec Gibralfaro", note: "Dernière entrée à 17 h. Gratuit le dimanche dès 14 h.",
  f: "Une partie de ses colonnes et de ses pierres vient du théâtre romain situé juste en dessous.",
  u: "https://alcazabaygibralfaro.malaga.eu/es/" });
add("monument", "Château de Gibralfaro", [36.72337, -4.41163], {
  a: "Camino de Gibralfaro 11", d: "La forteresse qui coiffe la colline. On vient surtout pour le chemin de ronde et la vue sur le port.",
  h: h("9 h–18 h"), t: "7 €, ou 10 € avec l'Alcazaba", note: "Dernière entrée à 17 h. Gratuit le dimanche dès 14 h. La montée à pied est raide.",
  u: "https://alcazabaygibralfaro.malaga.eu/es/" });
add("monument", "Théâtre romain", [36.72129, -4.4169], {
  a: "Calle Alcazabilla", d: "Des gradins du Ier siècle au pied de l'Alcazaba, bien visibles depuis la rue même quand le site est fermé.",
  h: ["10 h–18 h", "10 h–16 h", F, "10 h–18 h", F, "10 h–18 h", "10 h–18 h", "10 h–18 h"], t: "Gratuit",
  f: "Oublié pendant des siècles, il a été retrouvé par hasard en 1951.",
  u: "https://www.juntadeandalucia.es/aaiicc/enclaves/enclave-arqueologico-teatro-romano-de-malaga" });
add("monument", "Cathédrale de l'Incarnation", [36.72018, -4.41941], {
  a: "Calle Molina Lario 9", d: "Une immense cathédrale bâtie à l'emplacement de la grande mosquée. Deux orgues monumentaux et des toits accessibles par 200 marches.",
  h: ["10 h–18 h", "14 h–18 h", "10 h–18 h 30", "10 h 30–18 h", "14 h–18 h", "10 h–18 h 30", "10 h–18 h 30", "10 h–18 h"], t: "10 €", note: "Visite des toits à réserver à part.",
  f: "On la surnomme « la Manquita », la petite manchote : sa seconde tour n'a jamais été terminée.",
  u: "https://malagacatedral.com" });

/* ---------- Musées ---------- */
add("musee", "Musée Picasso", [36.72146, -4.41809], {
  e: "Munch et Picasso.",
  a: "Calle San Agustín 8", d: "Le parcours complet de l'artiste, des débuts aux dernières années, dans le palais de Buenavista.",
  h: h("10 h–18 h", { 3: "10 h–15 h", 4: F }), t: "13 €", note: "Gratuit les deux dernières heures du dimanche.",
  f: "Picasso est né à Málaga en 1881, à quelques rues de là.",
  u: "https://www.museopicassomalaga.org/visita" });
add("musee", "Maison natale de Picasso", [36.72409, -4.41754], {
  e: "Picasso, la propagande et l'engagement politique.",
  a: "Plaza de la Merced 15", d: "L'appartement où Picasso est né, avec des souvenirs de famille et des œuvres sur papier.",
  h: h("9 h 30–20 h"), t: "Payant, gratuit le dimanche dès 16 h", note: "L'un des rares musées ouverts le 6 janvier. Horaires du mardi 5 à confirmer." });
add("musee", "Musée Carmen Thyssen", [36.7216, -4.42289], {
  e: "« ¡Olé! » et le sculpteur Julio González.",
  a: "Calle Compañía 10", d: "La peinture espagnole et andalouse du XIXe siècle, dans un palais du centre historique.",
  h: h("10 h–20 h", { 2: F, 3: "10 h–18 h", 4: F }), t: "12 €", note: "Gratuit le dimanche dès 16 h." });
add("musee", "Centre Pompidou Málaga", [36.71904, -4.41325], {
  e: "« To Open Eyes » et « A ras de suelo ».",
  a: "Pasaje Doctor Carrillo Casaux", d: "L'art moderne et contemporain sous un cube de verre multicolore, posé sur le port.",
  h: h("9 h 30–20 h"), t: "7 à 9 €", note: "Fermé le mardi en temps normal, mais ouvert les veilles de fête et jours fériés. Gratuit le dimanche dès 16 h.",
  f: "C'est la première antenne du Centre Pompidou ouverte hors de France.",
  u: "https://centrepompidou-malaga.eu/visita/" });
add("musee", "Musée de Málaga", [36.71997, -4.41716], {
  e: "« Sombra y Cloro ».",
  a: "Palacio de la Aduana, Plaza de la Aduana", d: "Archéologie et beaux-arts dans l'ancien palais des douanes. Un bon refuge en cas de pluie.",
  h: ["9 h–21 h", "9 h–15 h", F, "9 h–21 h", F, "9 h–21 h", "9 h–21 h", "9 h–21 h"], t: "Gratuit pour les citoyens de l'UE", note: "Pensez à une pièce d'identité." });
add("musee", "Musée de l'automobile et de la mode", [36.69983, -4.43849], {
  a: "Avenida Sor Teresa Prat 15", d: "Des voitures de collection présentées avec des pièces de haute couture, dans une ancienne manufacture de tabac.",
  h: h("10 h–19 h", { 3: "10 h–14 h 30", 4: F }), t: "Payant", note: "Horaires ordinaires à vérifier sur le site avant de vous déplacer.",
  u: "https://museoautomovilmoda.com/" });
add("musee", "Musée du verre et du cristal", [36.72598, -4.42128], {
  a: "Plazuela Santísimo Cristo de la Sangre 2", d: "Une collection privée racontée par ses guides, dans une maison du XVIIIe siècle restée meublée.",
  h: h("11 h–19 h", { 2: F, 4: F }), t: "8 €, visite guidée comprise", note: "Dernière visite à 18 h. Visites possibles en français.",
  u: "https://www.museovidrioycristalmalaga.com/informacion.html" });
add("musee", "Musée Jorge Rando", [36.72667, -4.42371], {
  a: "Calle Cruz del Molinillo 12", d: "L'univers du peintre et sculpteur expressionniste Jorge Rando, dans un lieu calme.",
  h: ["10 h–14 h", F, "10 h–14 h, 16 h–20 h", "10 h–14 h", F, "10 h–14 h, 16 h–20 h", "10 h–14 h, 16 h–20 h", "10 h–14 h"], t: "Gratuit",
  u: "https://museojorgerando.org/es/visita" });
add("musee", "MUCAC La Coracha (ex-CAC)", [36.72155, -4.41276], {
  e: "« La Fiesta », les Verdiales et « Mediterráneo ».",
  a: "Paseo de Reding 1", d: "Le centre d'art contemporain de la ville, dans son site encore ouvert.",
  h: h("10 h–20 h", { 2: F, 4: Q }), t: "Gratuit",
  note: "Le CAC a changé de nom. Son bâtiment de la Calle Alemania, dans le Soho, est fermé temporairement.",
  u: "https://mucacmalaga.eu/exposiciones/mediterraneo-continente-sin-tierra/" });

add("musee", "La Térmica", [36.69005, -4.44515], {
  e: "« Fulgor y Delirio », le corps et le désir vus par le photographe Eugenio Recuenco.", a: "Avenida de los Guindos 48", d: "Un centre culturel de l'ouest de la ville, près de la mer.",
  h: h("10 h–14 h, 16 h–20 h", { 0: "10 h–15 h", 1: "10 h–15 h", 4: "10 h–15 h", 7: "10 h–15 h" }), t: "Gratuit", note: "Horaires de l'exposition. Le 6 janvier suit l'horaire des jours fériés : à confirmer.", u: "https://latermicamalaga.com/eugenio-recuenco-fulgor-y-delirio/" });

/* ---------- Quartiers ---------- */
add("quartier", "Marché central d'Atarazanas", [36.71843, -4.42406], {
  a: "Calle Atarazanas 10", d: "Poissons, fruits, olives et comptoirs à tapas sous une halle de fer éclairée par un grand vitrail.",
  h: h("9 h–14 h", { 1: F, 4: "fermeture probable" }), t: "Entrée libre", note: "Le matin est le bon moment. Certains étals ouvrent dès 8 h et ferment vers 15 h.",
  f: "C'était un chantier naval à l'époque nasride, au bord de l'eau. La grande porte d'origine a été conservée.",
  u: "https://mercadomalaga.es/mercados/mercado-central-atarazanas/" });
add("quartier", "Street art du Soho", [36.713, -4.42551], {
  a: "Autour de la Calle Alemania et de la Calle Comandante Benítez", d: "Des façades entières peintes par de grands noms, dont Obey et D*Face. Le point indique la fresque « Paz y Libertad ».",
  h: h(LIBRE), t: "Gratuit", note: "À voir de jour, en une petite heure de marche.",
  f: "Le projet MAUS a lancé la transformation du quartier en 2013.",
  u: "https://malagaurbana.com/blog/murales-soho-malaga" });
add("quartier", "La Casa Invisible", [36.72299, -4.42251], {
  a: "Calle Nosquera 11", d: "Un centre social et culturel autogéré, installé autour du patio d'une vieille demeure.",
  h: h(F, { 0: Q, 6: Q, 7: Q }), t: "Entrée libre",
  note: "Le lieu annonce son patio ouvert vendredi et samedi, 18 h 30–22 h 30, mais il est visé par un ordre de fermeture. À vérifier la veille.",
  f: "Le bâtiment est occupé par des habitants et des artistes depuis 2007.",
  u: "https://lainvisible.net/" });

/* ---------- Nature ---------- */
add("nature", "Palmeral de las Sorpresas", [36.71814, -4.41662], {
  a: "Muelle 2, port de Málaga", d: "Une promenade moderne entre palmiers et bassins, idéale pour rejoindre le Muelle Uno à pied.",
  h: h(LIBRE), t: "Gratuit", f: "Environ 400 palmiers y ont été plantés. La promenade a ouvert en 2011.",
  u: "https://www.tripadvisor.es/Attraction_Review-g187438-d2069310-Reviews-Palmeral_de_las_Sorpresas-Malaga_Costa_del_Sol_Province_of_Malaga_Andalucia.html" });
add("nature", "Plage de la Malagueta", [36.7164, -4.40831], {
  a: "Paseo Marítimo Pablo Ruiz Picasso", d: "La plage de la ville, à un quart d'heure à pied du centre. En janvier, plutôt pour marcher que pour nager.",
  h: h(LIBRE), t: "Gratuit" });
add("nature", "Jardin botanique La Concepción", [36.76236, -4.42695], {
  a: "Camino del Jardín Botánico 3", d: "Un jardin tropical historique au nord de la ville, avec cascades, palmiers et belvédère.",
  h: h("9 h 30–17 h 30", { 2: F, 4: Q }), t: "Payant", note: "Comptez un trajet en bus ou en taxi.",
  u: "https://laconcepcion.malaga.eu/es" });

/* ---------- Vues ---------- */
add("vue", "Mirador de Gibralfaro", [36.72249, -4.41209], {
  a: "Sur le chemin qui monte au château", d: "La carte postale de Málaga : les arènes, le port et la mer. Très fréquenté au coucher du soleil.",
  h: h(LIBRE), t: "Gratuit", note: "Début janvier, le soleil se couche vers 18 h 15 : arrivez une demi-heure avant." });
add("vue", "Mirador de l'Alcazaba", [36.72148, -4.41622], {
  a: "Au-dessus du théâtre romain", d: "Quelques marches suffisent pour voir le théâtre romain, les toits du centre et la cathédrale.",
  h: h("10 h–17 h", { 4: Q }), t: "Gratuit" });

/* ---------- Excursions ---------- */
add("excursion", "Caminito del Rey", [36.915833, -4.772778], {
  a: "Ardales et Álora, à 58 km", d: "Une passerelle accrochée aux parois d'une gorge vertigineuse. Le parcours est à sens unique.",
  h: h("sur créneau réservé", { 4: Q }), t: "10 €, ou 18 € avec guide",
  note: "Au 26 décembre, les billets simples étaient épuisés jusqu'au 2 mars. Il restait quelques visites guidées, surtout du 7 au 10. Réservez tout de suite. Dès 8 ans, navette à 2,50 €.",
  f: "Il doit son nom au roi Alphonse XIII, venu inaugurer le barrage voisin en 1921.",
  u: "https://www.caminitodelrey.info/fr" });
add("excursion", "Grottes de Nerja", [36.762, -3.84486], {
  a: "Maro, Nerja", d: "Des salles souterraines gigantesques et leurs colonnes de calcaire, à l'est de la Costa del Sol.",
  h: h("9 h 15–16 h 30", { 4: F }), t: "16 à 18 € en ligne", note: "Horaire parfois prolongé jusqu'à 17 h 30 pendant les fêtes.",
  f: "Cinq garçons les ont découvertes le 12 janvier 1959, en cherchant des chauves-souris.",
  u: "https://cuevadenerja.es/" });
add("excursion", "Frigiliana", [36.79086, -3.89533], {
  a: "À quelques kilomètres de Nerja", d: "Un village blanc aux ruelles pavées et fleuries, facile à combiner avec les grottes de Nerja.", h: h(LIBRE), t: "Gratuit" });
add("excursion", "Torcal de Antequera", [36.9531, -4.544], {
  a: "Antequera", d: "Un paysage de roches empilées comme des assiettes, avec des sentiers balisés au départ du centre d'accueil.",
  h: h("10 h–17 h", { 3: "10 h–14 h", 4: F }), t: "Gratuit", note: "Ces horaires sont ceux du centre d'accueil : les sentiers restent accessibles. Il fait nettement plus froid qu'à Málaga.",
  f: "Ces roches se sont formées au fond de la mer, il y a plus de 150 millions d'années.",
  u: "https://www.torcaldeantequera.com/informacion/preguntas-frecuentes/" });
add("excursion", "Ronda et le Puente Nuevo", [36.74063, -5.16585], {
  a: "Ronda", d: "Une ville perchée, coupée en deux par une gorge que franchit un pont de 98 mètres de haut.",
  h: ["10 h–14 h, 15 h–18 h", "10 h–15 h", "10 h–14 h, 15 h–18 h", "10 h–18 h", F, "10 h–18 h", "10 h–18 h", "10 h–14 h, 15 h–18 h"], t: "2,50 € pour l'intérieur du pont",
  note: "Horaires du centre d'interprétation. La vue sur le pont est libre à toute heure.",
  f: "Un premier pont s'est effondré en faisant une cinquantaine de morts. L'actuel a été achevé en 1793." });
add("excursion", "Alhambra de Grenade", [37.1761, -3.5881], {
  a: "Grenade", d: "Les palais nasrides, l'Alcazaba et les jardins du Generalife. Une journée entière depuis Málaga.",
  h: h("8 h 30–18 h"), t: "22,27 €", note: "Souvent complet : réservez avant tout le reste. Nocturnes vendredi et samedi, 20 h–21 h 30.",
  u: "https://www.alhambra-patronato.es/visitar/horarios-y-tarifas" });
add("excursion", "Pont suspendu d'El Saltillo", [36.8733, -4.0817], {
  a: "Départ de Canillas de Aceituno", d: "Une randonnée de montagne vers un pont suspendu au-dessus d'un ravin.",
  h: h(Q), t: "Gratuit", note: "Sentier fermé pour travaux jusqu'au 24 décembre, réouverture non confirmée. Appelez la mairie avant de partir. Le point indique le village de départ.",
  f: "Le pont a été inauguré en 2020." });

/* ---------- Restaurants ---------- */
add("resto", "Casa Lola Strachan", [36.71973, -4.42039], { p: "€€", a: "Calle Strachan 11", d: "Bar à tapas et pinchos animé et bruyant. Venez vers 19 h pour éviter l'attente.", h: h("12 h 30–23 h 30") });
add("resto", "Uvedoble", [36.72047, -4.41753], { p: "€€", a: "Calle Alcazabilla 1", d: "Des tapas créatives et modernes, à deux pas du théâtre romain. Réservation conseillée en terrasse.", h: h("12 h 30–0 h", { 1: F }) });
add("resto", "Mexicano Tulum", [36.72426, -4.42059], { p: "€€", a: "Calle Carretería 102", d: "Tacos, burritos généreux et margaritas, pour changer des tapas. Options végétariennes.", h: h("13 h–0 h") });
add("resto", "La Taberna del Pintxo", [36.71875, -4.42204], { p: "€€", a: "Calle Alarcón Luján 12", d: "Des bouchées à la mode basque, à prendre au comptoir ou au passage des plateaux.", h: h("12 h 30–0 h"), f: "L'addition se fait en comptant les piques restées dans votre assiette." });
add("resto", "El Calafate", [36.7227, -4.4227], { p: "€", a: "Calle Andrés Pérez 6", d: "Une cuisine végétarienne simple et abordable, dans une petite rue du nord-ouest du centre.", h: h("13 h–23 h", { 0: "13 h–0 h", 1: Q, 6: "13 h–0 h", 7: "13 h–0 h" }) });
add("resto", "Ummo", [36.72651, -4.38203], { p: "€€", a: "Calle Flamencos 1", d: "Pizzas napolitaines au levain et pâtes artisanales, dans l'est de la ville.", h: ["13 h–16 h 30, 20 h–23 h 30", "13 h–16 h 30, 19 h 30–23 h 30", "19 h 30–23 h 30", "19 h 30–23 h 30", "19 h 30–23 h 30", "13 h–16 h 30, 20 h–23 h 30", "13 h–16 h 30, 20 h–23 h 30", "13 h–16 h 30, 20 h–23 h 30"] });

/* ---------- Plage ---------- */
add("plage", "El Cachalote", [36.72001, -4.40521], { p: "€€", a: "Plage de la Malagueta", d: "Poissons et espetos (sardines grillées au feu de bois) les pieds dans le sable.", h: h(Q), note: "Son site annonce une fermeture pour congés, sans date de reprise. Appelez le +34 627 863 723.", f: "La maison existe depuis 1980." });
add("plage", "Chiringuito Mediterráneo", [36.72286, -4.39314], { p: "€€", a: "Paseo Marítimo Pablo Ruiz Picasso 71", d: "Une grande terrasse sur la plage, pour un déjeuner sans se presser.", h: h(F), note: "Annoncé fermé jusqu'au 10 janvier : à garder pour un prochain voyage." });
add("plage", "El Balneario, Baños del Carmen", [36.72087, -4.38159], { p: "€€", a: "Calle Bolivia", d: "Un ancien établissement de bains face à la mer. Allez-y pour un verre au soleil couchant.", h: h("12 h–20 h", { 0: "12 h–0 h", 6: "12 h–0 h", 7: "12 h–0 h" }), note: "Le blog Zest in a Tote déconseille d'y manger, à cause du service.", f: "Ouvert en 1918, il a accueilli en 1922 le premier terrain de football de la ville." });
add("plage", "Los Cuñaos", [36.71957, -4.36763], { p: "€€", a: "Paseo Marítimo de Pedregalejo", d: "Espetos, calamars et poissons frits sans chichis. Le coup de cœur du blog Zest in a Tote.", h: h("12 h–17 h", { 2: Q }), f: "Une adresse familiale depuis 1983." });
add("plage", "La Chancla", [36.72076, -4.3726], { p: "€€", a: "Calle Cenacheros 54, Pedregalejo", d: "Cuisine méditerranéenne et asiatique en bord de plage, du petit-déjeuner au dîner.", h: h("8 h 30–23 h") });
add("plage", "La Machina", [36.72102, -4.37469], { p: "€€", a: "Paseo Marítimo El Pedregal 42", d: "Tortilla, croquetas et burgers réputés, sur la promenade piétonne.", h: h("13 h–1 h", { 0: "10 h–1 h", 1: "10 h–1 h", 6: "10 h–1 h", 7: "10 h–1 h" }) });

/* ---------- Bars ---------- */
add("bar", "El Pimpi", [36.72178, -4.41791], { p: "€€", a: "Calle Granada 62", d: "La bodega la plus célèbre de la ville : tonneaux signés, patios et vin doux de Málaga. Réservez pour dîner.", h: h("12 h–0 h", { 0: "12 h–0 h 30", 6: "12 h–0 h 30", 7: "12 h–0 h 30" }), f: "Les « pimpis » aidaient les équipages et les voyageurs débarqués au port. La maison date du XVIIIe siècle, la bodega de 1971.", u: "https://elpimpi.com" });
add("bar", "Antigua Casa de Guardia", [36.71781, -4.42331], { p: "€", a: "Alameda Principal 18", d: "Vin tiré du tonneau, debout au comptoir, avec quelques fruits de mer. Environ 2 € le verre.", h: ["10 h–22 h 45", "11 h–15 h", "10 h–22 h", "10 h–22 h", "10 h–22 h", "10 h–22 h", "10 h–22 h 45", "10 h–22 h 45"], f: "Fondée en 1840. Le serveur note encore votre addition à la craie sur le comptoir.", u: "https://antiguacasadeguardia.com" });
add("bar", "Ático, rooftop du Málaga Palacio", [36.71917, -4.41954], { p: "€€€", a: "Calle Cortina del Muelle 1, dernier étage", d: "Un verre en hauteur, face à la cathédrale et au port. Parfait au coucher du soleil.", h: h("12 h 30–0 h", { 0: "12 h 30–1 h", 6: "12 h 30–1 h", 7: "12 h 30–1 h" }), note: "Des clients signalent une entrée à environ 11 € avec une consommation. Parfois privatisé.", u: "https://www.marriott.com/es/hotels/agpmg-ac-hotel-malaga-palacio/dining/" });

/* ---------- Cafés ---------- */
add("cafe", "Casa Aranda", [36.71895, -4.42314], { p: "€", a: "Calle Herrería del Rey 3", d: "L'institution du chocolat-churros, répartie des deux côtés d'une ruelle.", h: h("9 h–13 h, 17 h–20 h 15"), note: "Horaires approximatifs.", f: "On y sert des churros depuis 1932." });
add("cafe", "Massimo Cafe", [36.72064, -4.42457], { p: "€", a: "Calle Cisneros 13", d: "Un petit-déjeuner à partir de 2,50 €, dont une surprenante pizza du matin.", h: ["8 h 15–21 h", "8 h 15–20 h", "8 h 15–20 h 30", "8 h 15–20 h 30", "8 h 15–20 h 30", "8 h 15–20 h 30", "8 h 15–21 h", "8 h 15–21 h"] });
add("cafe", "Tejeringo's Coffee, centre", [36.72305, -4.42069], { p: "€", a: "Centre historique", d: "Des churros à la mode de Málaga et un chocolat bien épais, en plein centre.", h: h("8 h 30–20 h 30"), f: "Le « tejeringo » est le churro local, à la pâte plus dense." });
add("cafe", "Tejeringo's Coffee, El Palo", [36.72018, -4.36336], { p: "€", a: "Avenida Pío Baroja 14, El Palo", d: "L'adresse testée par le blog Zest in a Tote : churros peu gras, chocolat épais et service rapide.", h: h("8 h–12 h 30, 17 h–20 h 30", { 0: "8 h 30–13 h, 17 h–20 h 30", 1: "8 h 30–13 h, 17 h–20 h 30", 4: "8 h 30–13 h, 17 h–20 h 30", 7: "8 h 30–13 h, 17 h–20 h 30" }) });

/* ---------- 100 Montaditos ---------- */
const MD = "Petits sandwichs chauds et bière à prix mini.";
const mont = (s, ll, a, hh, note) => add("montaditos", "100 Montaditos, " + s, ll, { p: "€", a, d: MD, h: hh, note, f: "Les mercredis et dimanches, c'est « Euromanía » : une grande partie de la carte passe à prix réduit." });
mont("Muelle Uno", [36.71467, -4.41463], "Muelle Uno, port de Málaga", h("12 h–0 h"));
mont("Atarazanas", [36.71885, -4.42357], "Calle Sagasta 3", ["10 h–23 h 30", "12 h–23 h 30", "9 h–23 h", "9 h–23 h", "9 h–23 h 30", "9 h–23 h", "9 h–23 h 30", "10 h–23 h 30"]);
mont("Constitución", [36.72087, -4.42216], "Plaza de la Constitución 3", h(Q), "Adresse active en 2026, horaires non trouvés.");
mont("Alcazabilla", [36.72225, -4.41694], "Calle Alcazabilla 12", h(Q), "Un hébergement est désormais signalé à cette adresse : le restaurant a peut-être fermé.");
mont("gare Vialia", [36.71196, -4.43291], "Gare María Zambrano, centre Vialia", h("12 h–23 h", { 0: "12 h–0 h", 6: "12 h–0 h", 7: "12 h–0 h" }));
mont("Larios Centro", [36.71526, -4.43272], "Avenida de la Aurora 25", ["10 h–22 h 30", "13 h–23 h", "10 h–23 h", "10 h–23 h", "10 h–23 h 30", "10 h–23 h", "10 h–23 h", "10 h–22 h 30"]);
mont("Rosaleda", [36.73461, -4.43188], "Centre commercial Rosaleda, Avenida Simón Bolívar", h(Q), "Horaires non trouvés.");
mont("Málaga Nostrum", [36.68519, -4.47118], "Calle Jaén 1", h("12 h–23 h", { 0: "12 h–0 h", 4: "12 h–0 h", 6: "12 h–0 h", 7: "12 h–0 h" }));
mont("Plaza Mayor", [36.65647, -4.48033], "Centre commercial Plaza Mayor", h("12 h–0 h"));

/* ---------- Mercadona ---------- */
const MH = h("9 h–21 h 30", { 1: F, 4: F });
const merc = (s, lat, lon, o = {}) => add("mercadona", "Mercadona, " + s, [lat, lon], { a: s, d: "Supermarché de la chaîne espagnole, pratique pour cuisiner sur place.", h: MH, note: "Fermé les dimanches 3 et 10 et le mercredi 6 janvier : faites le plein la veille.", ...o });
merc("Calle Martínez Maldonado 6", 36.72186, -4.4322, { d: "Le plus proche de l'ouest du centre historique, à un quart d'heure à pied." });
merc("Calle Gutenberg 1", 36.72103, -4.40529, { d: "Le plus pratique côté Malagueta, tout près de la plage." });
merc("Explanada de la Estación 1", 36.71237, -4.43237, { d: "À la gare María Zambrano, idéal à l'arrivée.", h: h("10 h–22 h", { 1: F, 4: F }) });
merc("Avenida del Doctor Marañón 8", 36.72955, -4.42822);
merc("Calle Albéniz 35", 36.73523, -4.41858);
merc("Camino de Suárez 22", 36.72754, -4.43822);
merc("Calle Eduardo Marquina 10", 36.70372, -4.43851);
merc("Avenida Santa Rosa de Lima 20", 36.72024, -4.44986);
merc("Camino San Rafael 55", 36.70737, -4.44813);
merc("Avenida de Velázquez 43", 36.69733, -4.44802);
merc("Avenida de Velázquez 95", 36.69235, -4.4546);
merc("Carril del Conde 8", 36.6956, -4.45285);
merc("Avenida de Europa 97", 36.69956, -4.45257);
merc("Avenida Imperio Argentina 1", 36.68418, -4.4576);
merc("Calle Ortega y Gasset 289", 36.70581, -4.46949);
merc("Bulevar Louis Pasteur 17", 36.71699, -4.46447);
merc("Calle Píndaro", 36.71989, -4.48181);
merc("Avenida Arquitecto Luis Bono 17", 36.73859, -4.4916);
merc("Calle Emilio Thuiller 2", 36.74232, -4.42224);
merc("Camino de Casabermeja 64", 36.75279, -4.42376);
merc("Calle Olmos 43", 36.73763, -4.38058);
merc("Avenida Juan Sebastián Elcano 147", 36.72231, -4.36445, { d: "Le plus pratique pour Pedregalejo et El Palo." });
merc("Calle Algarrobo", 36.72327, -4.35092);
merc("Calle Lugo", 36.68427, -4.47047, { note: "Position approximative dans la rue. Fermé les dimanches 3 et 10 et le mercredi 6 janvier." });
merc("Calle Doctor Ramos Acosta 104", 36.66204, -4.49859);
merc("Plaza Mayor", 36.65826, -4.4757, { a: "Calle Alfonso Ponce de León" });
merc("Calle Bratislava", 36.72248, -4.54419);
add("mercadona", "Carrefour Express Especería", [36.72084, -4.42318], { a: "Calle Especería 7", d: "Ce n'est pas un Mercadona, mais le dépannage du dimanche en plein centre.", h: h(Q, { 1: "9 h–23 h 30" }), note: "Ouvert le dimanche. Horaires des autres jours et du 6 janvier à vérifier sur place." });
