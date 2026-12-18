/* =========================================================================
   KRILLIARDE – Fragen
   1) VORLAGEN: erzeugen Fragen automatisch aus den Listen in listen.js
   2) EIGENE FRAGEN: handgeschrieben, Antworten mit ";" getrennt.
      - Reihenfolge = von "sagt jeder" bis "sagt keiner"
      - "||" trennt die Stufen:  Plankton || Schwarmfisch || Rarität || Tiefseefund || Krilliarde
        (ohne "||" werden die Stufen automatisch aus der Reihenfolge berechnet)
      - "|" = gleichwertige Schreibweisen,  "!" davor = Besserwisser-Antwort
      - "*" davor = auf jeden Fall Krilliarde (nur ohne "||" nötig)
   Neue Frage? Einfach unten in K.EIGENE ein Objekt dazuschreiben. Fertig.
   ========================================================================= */
window.K = window.K || {};

// „aus: 2“ = ab Fragen-Version 2 nicht mehr im Tagesplan (bleibt für alte Tage & Duelle erhalten)
K.VORLAGEN = [
  /* ---- Länder ---- */
  { kat: "Länder", text: "Nenne ein Land, das mit „B“ beginnt.", quelle: "laender", buchstabe: "B", aus: 2 },
  { kat: "Länder", text: "Nenne ein Land, das mit „K“ beginnt.", quelle: "laender", buchstabe: "K", aus: 2 },
  { kat: "Länder", text: "Nenne ein Land, das mit „M“ beginnt.", quelle: "laender", buchstabe: "M", aus: 2 },
  { kat: "Länder", text: "Nenne ein Land, das mit „S“ beginnt.", quelle: "laender", buchstabe: "S", aus: 2 },
  { kat: "Länder", text: "Nenne ein Land, das mit „T“ beginnt.", quelle: "laender", buchstabe: "T", aus: 2 },
  { kat: "Länder", text: "Nenne ein Land, das mit „L“ beginnt.", quelle: "laender", buchstabe: "L", aus: 2 },
  { kat: "Länder", text: "Nenne ein Land, das auf „-ien“ endet.", quelle: "laender", endung: "ien" },
  { kat: "Länder", text: "Nenne ein Land, das auf „-land“ endet.", quelle: "laender", endung: "land", aus: 2 },
  { kat: "Länder", text: "Nenne ein Land, das auf „-a“ endet.", quelle: "laender", endung: "a", aus: 2 },
  { kat: "Länder", text: "Nenne ein Land in Europa.", quelle: "laender", tag: "EU", aus: 2 },
  { kat: "Länder", text: "Nenne ein Land in Asien.", quelle: "laender", tag: "AS", aus: 2 },
  { kat: "Länder", text: "Nenne ein Land in Afrika.", quelle: "laender", tag: "AF" },
  { kat: "Länder", text: "Nenne ein Land in Südamerika.", quelle: "laender", tag: "SA", aus: 2 },
  { kat: "Länder", text: "Nenne ein Land in Nord- oder Mittelamerika (inkl. Karibik).", quelle: "laender", tag: "NA", aus: 2 },
  { kat: "Länder", text: "Nenne ein Land in Ozeanien.", quelle: "laender", tag: "OZ", aus: 2 },
  { kat: "Länder", text: "Nenne ein Land mit genau 4 Buchstaben.", quelle: "laender", laenge: 4 },

  /* ---- Hauptstädte ---- */
  { kat: "Hauptstädte", text: "Nenne eine Hauptstadt in Europa.", quelle: "hauptstaedte", tag: "EU" },
  { kat: "Hauptstädte", text: "Nenne eine Hauptstadt in Afrika.", quelle: "hauptstaedte", tag: "AF", aus: 2 },
  { kat: "Hauptstädte", text: "Nenne eine Hauptstadt in Asien.", quelle: "hauptstaedte", tag: "AS", aus: 2 },
  { kat: "Hauptstädte", text: "Nenne eine Hauptstadt in Amerika (Nord, Mittel oder Süd).", quelle: "hauptstaedte", tag: ["NA", "SA"], aus: 2 },
  { kat: "Hauptstädte", text: "Nenne eine Hauptstadt, die mit „B“ beginnt.", quelle: "hauptstaedte", buchstabe: "B", aus: 2 },
  { kat: "Hauptstädte", text: "Nenne eine Hauptstadt, die mit „M“ beginnt.", quelle: "hauptstaedte", buchstabe: "M", aus: 2 },
  { kat: "Hauptstädte", text: "Nenne eine Hauptstadt, die mit „S“ beginnt.", quelle: "hauptstaedte", buchstabe: "S", aus: 2 },
  { kat: "Hauptstädte", text: "Nenne eine Hauptstadt, die mit „K“ beginnt.", quelle: "hauptstaedte", buchstabe: "K", aus: 2 },

  /* ---- Deutsche Städte ---- */
  { kat: "Städte", text: "Nenne eine deutsche Stadt, die mit „B“ beginnt.", quelle: "staedte", buchstabe: "B", aus: 2 },
  { kat: "Städte", text: "Nenne eine deutsche Stadt, die mit „H“ beginnt.", quelle: "staedte", buchstabe: "H", aus: 2 },
  { kat: "Städte", text: "Nenne eine deutsche Stadt, die mit „S“ beginnt.", quelle: "staedte", buchstabe: "S", aus: 2 },
  { kat: "Städte", text: "Nenne eine deutsche Stadt, die mit „W“ beginnt.", quelle: "staedte", buchstabe: "W", aus: 2 },
  { kat: "Städte", text: "Nenne eine deutsche Stadt, die auf „-burg“ endet.", quelle: "staedte", endung: "burg" },
  { kat: "Städte", text: "Nenne eine deutsche Stadt, die auf „-berg“ endet.", quelle: "staedte", endung: "berg", aus: 2 },
  { kat: "Städte", text: "Nenne eine deutsche Stadt, die auf „-heim“ endet.", quelle: "staedte", endung: "heim", aus: 2 },
  { kat: "Städte", text: "Nenne eine deutsche Stadt, die auf „-hausen“ endet.", quelle: "staedte", endung: "hausen", aus: 2 },
  { kat: "Städte", text: "Nenne eine deutsche Stadt, die auf „-ingen“ endet.", quelle: "staedte", endung: "ingen", aus: 2 },
  { kat: "Städte", text: "Nenne eine deutsche Stadt, die auf „-stadt“ endet.", quelle: "staedte", endung: "stadt", aus: 2 },
  { kat: "Städte", text: "Nenne eine deutsche Stadt mit „Bad“ im Namen.", quelle: "staedte", praefix: "Bad ", aus: 2 },
  { kat: "Städte", text: "Nenne eine Stadt in Bayern.", quelle: "staedte", tag: "BY", aus: 2 },
  { kat: "Städte", text: "Nenne eine Stadt in Nordrhein-Westfalen.", quelle: "staedte", tag: "NW", aus: 2 },
  { kat: "Städte", text: "Nenne eine Stadt in Baden-Württemberg.", quelle: "staedte", tag: "BW", aus: 2 },
  { kat: "Städte", text: "Nenne eine Stadt in Niedersachsen.", quelle: "staedte", tag: "NI", aus: 2 },
  { kat: "Städte", text: "Nenne eine Stadt in Hessen.", quelle: "staedte", tag: "HE", aus: 2 },
  { kat: "Städte", text: "Nenne eine Stadt in Sachsen.", quelle: "staedte", tag: "SN", aus: 2 },
  { kat: "Städte", text: "Nenne eine Stadt in Thüringen.", quelle: "staedte", tag: "TH", aus: 2 },
  { kat: "Städte", text: "Nenne eine Stadt in Schleswig-Holstein.", quelle: "staedte", tag: "SH", aus: 2 },

  /* ---- Tiere ---- */
  { kat: "Tiere", text: "Nenne ein Tier, das mit „E“ beginnt.", quelle: "tiere", buchstabe: "E", aus: 2 },
  { kat: "Tiere", text: "Nenne ein Tier, das mit „F“ beginnt.", quelle: "tiere", buchstabe: "F", aus: 2 },
  { kat: "Tiere", text: "Nenne ein Tier, das mit „K“ beginnt.", quelle: "tiere", buchstabe: "K" },
  { kat: "Tiere", text: "Nenne ein Tier, das mit „P“ beginnt.", quelle: "tiere", buchstabe: "P", aus: 2 },
  { kat: "Tiere", text: "Nenne ein Tier, das mit „S“ beginnt.", quelle: "tiere", buchstabe: "S", aus: 2 },
  { kat: "Tiere", text: "Nenne ein Tier, das mit „W“ beginnt.", quelle: "tiere", buchstabe: "W" },
  { kat: "Tiere", text: "Nenne einen Vogel.", quelle: "tiere", tag: "V" },
  { kat: "Tiere", text: "Nenne ein Säugetier.", quelle: "tiere", tag: "S" },
  { kat: "Tiere", text: "Nenne einen Fisch.", quelle: "tiere", tag: "F" },
  { kat: "Tiere", text: "Nenne ein Tier, das im Meer lebt.", quelle: "tiere", tag: "Meer" },
  { kat: "Tiere", text: "Nenne ein Insekt.", quelle: "tiere", tag: "I" },
  { kat: "Tiere", text: "Nenne ein Reptil.", quelle: "tiere", tag: "R" },
  { kat: "Tiere", text: "Nenne ein Tier, das man auf einem Bauernhof findet.", quelle: "tiere", tag: "Hof" },
  { kat: "Tiere", text: "Nenne ein Tier, das in Afrika lebt.", quelle: "tiere", tag: "Afrika" },
  { kat: "Tiere", text: "Nenne ein Tier mit genau 3 Buchstaben.", quelle: "tiere", laenge: 3 },
  { kat: "Tiere", text: "Nenne ein Tier mit genau 4 Buchstaben.", quelle: "tiere", laenge: 4, aus: 2 },

  /* ---- Chemie ---- */
  { kat: "Chemie", text: "Nenne ein chemisches Element.", quelle: "elemente" },
  { kat: "Chemie", text: "Nenne ein chemisches Element, das auf „-ium“ endet.", quelle: "elemente", endung: "ium" },
  { kat: "Chemie", text: "Nenne ein chemisches Element, das mit „B“ beginnt.", quelle: "elemente", buchstabe: "B", aus: 2 },
  { kat: "Chemie", text: "Nenne ein chemisches Element, das mit „S“ beginnt.", quelle: "elemente", buchstabe: "S", aus: 2 },

  /* ---- Obst & Gemüse ---- */
  { kat: "Essen", text: "Nenne eine Obstsorte.", quelle: "obstgemuese", tag: "O" },
  { kat: "Essen", text: "Nenne eine Gemüsesorte.", quelle: "obstgemuese", tag: "G" },
  { kat: "Essen", text: "Nenne Obst oder Gemüse, das mit „K“ beginnt.", quelle: "obstgemuese", buchstabe: "K" },
  { kat: "Essen", text: "Nenne Obst oder Gemüse, das mit „B“ beginnt.", quelle: "obstgemuese", buchstabe: "B", aus: 2 },
  { kat: "Essen", text: "Nenne Obst oder Gemüse, das mit „P“ beginnt.", quelle: "obstgemuese", buchstabe: "P", aus: 2 },
  { kat: "Essen", text: "Nenne Obst oder Gemüse, das mit „M“ beginnt.", quelle: "obstgemuese", buchstabe: "M", aus: 2 }
];

K.EIGENE = [
  /* ================= WELTALL ================= */
  { kat: "Weltall", text: "Nenne einen Planeten oder Zwergplaneten unseres Sonnensystems.", a: `
    Mars; Erde; Jupiter; Saturn ||
    Venus; Merkur; Neptun; Uranus; !Pluto ||
    Ceres ||
    Eris ||
    Haumea; Makemake` },

  { kat: "Weltall", text: "Nenne einen Mond in unserem Sonnensystem.", a: `
    Mond|Erdmond; Titan; Europa ||
    Io; Ganymed; Kallisto|Callisto; Phobos; Deimos ||
    Enceladus; Triton; Charon; Miranda; Oberon; Titania ||
    Rhea; Iapetus|Japetus; Dione; Tethys; Mimas; Ariel; Umbriel; Hyperion; Phoebe; Nereide|Nereid; Proteus; Amalthea; Pandora; Prometheus; Janus; Epimetheus ||
    Dysnomia; Nix; Hydra; Kerberos; Styx; Metis; Adrastea; Thebe; Himalia; Puck; Larissa; Galatea; Despina; Thalassa; Najade|Naiad; Sycorax; Caliban; Pan; Atlas; Daphnis; Helene; Telesto; Kalypso|Calypso; Hiʻiaka|Hiiaka; Namaka` },

  { kat: "Weltall", text: "Nenne ein Sternbild.", a: `
    Großer Bär; Orion; Kassiopeia|Cassiopeia; !Großer Wagen ||
    Kleiner Bär; Kreuz des Südens; Andromeda; Pegasus; Löwe; Skorpion; Zwillinge; Stier; Widder; Krebs; Jungfrau; Waage; Schütze; Steinbock; Wassermann; Fische ||
    Schwan; Leier; Adler; Drache; Herkules; Perseus; Fuhrmann; Bärenhüter|Bootes; Kepheus|Cepheus; Delfin; Großer Hund; Kleiner Hund; Hase; Einhorn; Wolf; Phönix; Schlangenträger; Walfisch; Rabe; Zentaur; Nördliche Krone; Haar der Berenike ||
    Pfeil; Füchschen; Giraffe; Luchs; Eridanus; Schlange; Becher; Wasserschlange; Südliche Krone; Jagdhunde; Kleiner Löwe; Dreieck; Eidechse; Füllen|Kleines Pferd; Südlicher Fisch; Kranich; Tukan; Pfau; Paradiesvogel; Fliegender Fisch; Schiffskiel; Segel; Achterdeck; Kompass; Winkelmaß; Altar; Südliches Dreieck; Fernrohr; Indianer; Oktant; Mikroskop; Bildhauer; Pendeluhr|Uhr; Netz; Schwertfisch|Dorado; Tafelberg; Maler|Malerstaffelei; Taube; Sextant; Fliege; Chamäleon; Zirkel; Kleine Wasserschlange; Schild ||
    Luftpumpe; Chemischer Ofen; Grabstichel` },

  /* ================= DEUTSCHLAND ================= */
  { kat: "Deutschland", text: "Nenne ein deutsches Bundesland.", a: `
    Bayern; Nordrhein-Westfalen|NRW; Berlin; Hamburg ||
    Baden-Württemberg|BaWü; Niedersachsen; Hessen; Sachsen ||
    Schleswig-Holstein; Rheinland-Pfalz; Brandenburg; Thüringen; !Saarland ||
    Mecklenburg-Vorpommern; Bremen ||
    Sachsen-Anhalt` },

  { kat: "Deutschland", text: "Nenne einen Fluss in Deutschland.", a: `
    Rhein; Elbe; Donau ||
    Main; Mosel; Weser; Spree; Isar; Neckar ||
    Oder; Ems; Havel; Saale; Inn; Ruhr; Lahn; Lech; Fulda; Werra; Saar ||
    Nahe; Sieg; Lippe; Iller; Wupper; Regen; Naab; Ilm; Unstrut; Aller; Leine; Mulde; Neiße; Altmühl; Peene; Warnow; Trave; Weiße Elster; Schwarze Elster; Kinzig; Murg; Jagst; Tauber; Ahr; Erft; Eider; Oker; Hunte; Wümme; Ilmenau; Salzach; Wertach; Vils; Rur; Bode; Ruwer ||
    Kocher; Pegnitz; Wiese; Pleiße; Itz; Nidda; Wiesent` },

  /* ================= ESSEN ================= */
  { kat: "Essen", text: "Nenne eine Nudelsorte.", a: `
    Spaghetti; Penne; Fusilli|Spirelli ||
    Farfalle; Tagliatelle; Lasagne; Tortellini; Ravioli; Makkaroni|Maccheroni; Rigatoni ||
    Linguine; Tortiglioni; Gnocchi; Spätzle; Cannelloni; Conchiglie|Muschelnudeln; Orecchiette; Pappardelle; Fettuccine; Bandnudeln; Hörnchennudeln|Hörnchen; Glasnudeln; Reisnudeln; Udon; Ramen; Soba; Tortelloni; Capellini; Vermicelli|Fadennudeln; Mie-Nudeln|Mie ||
    Bucatini; Ditalini; Kritharaki|Orzo; Trofie; Casarecce; Strozzapreti; Paccheri; Radiatori; Campanelle; Cavatappi; Mafaldine|Reginette; Maultaschen; Schupfnudeln; Fregola; Cavatelli; Pici; Agnolotti; Lumaconi; Mezze Maniche; Anelli; Stelline; Buchstabennudeln; Sternchennudeln; Tagliolini|Taglierini; Spaghettini; Gemelli; Garganelli; Cappelletti ||
    Gigli; Lorighittas; Corzetti; Fileja; Busiate; Testaroli; Su Filindeu; Strangozzi` },

  { kat: "Essen", text: "Nenne ein Gewürz oder Küchenkraut.", a: `
    Salz; Pfeffer; Paprika; Basilikum; Petersilie ||
    Oregano; Thymian; Rosmarin; Zimt; Curry; Chili; Knoblauch; Schnittlauch; Dill; Muskat|Muskatnuss; Ingwer; Kurkuma; Kreuzkümmel|Cumin; Kümmel ||
    Koriander; Minze|Pfefferminze; Salbei; Majoran; Lorbeer|Lorbeerblatt; Nelke|Gewürznelke; Vanille; Kardamom; Anis; Sternanis; Estragon; Liebstöckel|Maggikraut; Bohnenkraut; Senf|Senfsaat; Cayennepfeffer; Piment; Safran; Zitronengras; Bärlauch; Kerbel; Fenchelsamen; Wacholder|Wacholderbeeren; Sesam; Mohn ||
    Bockshornklee; Asafoetida|Asant|Teufelsdreck; Sumach|Sumak; Galgant; Ajowan; Kaffirlimette|Kaffirlimettenblätter; Schwarzkümmel; Zitronenmelisse; Borretsch; Pimpinelle; Ysop; Szechuanpfeffer|Sichuanpfeffer; Garam Masala; Ras el-Hanout; Za'atar|Zatar; Berbere; Tonkabohne; Muskatblüte|Macis; Langer Pfeffer|Stangenpfeffer; Lavendel; Kapern; Shiso; Kala Namak|Schwarzsalz ||
    Kubebenpfeffer; Paradieskörner|Malagettapfeffer; Mahlab; Epazote; Annatto; Amchur|Mangopulver` },

  { kat: "Essen", text: "Nenne ein Gericht der deutschen Küche.", a: `
    Schnitzel; Bratwurst; Currywurst; Sauerkraut; Brezel|Breze|Brezn ||
    Käsespätzle|Spätzle; Kartoffelsalat; Knödel|Klöße|Kloß; Rouladen|Rinderroulade; Sauerbraten; Schweinebraten; Eintopf; Leberkäse; Weißwurst; Maultaschen; Bratkartoffeln; Kartoffelpuffer|Reibekuchen|Reibeplätzchen; Frikadelle|Bulette|Fleischpflanzerl; Schwarzwälder Kirschtorte; Apfelstrudel; Flammkuchen ||
    Königsberger Klopse; Labskaus; Himmel und Erde; Grünkohl mit Pinkel|Grünkohl; Eisbein|Schweinshaxe|Haxe; Leipziger Allerlei; Saumagen; Zwiebelkuchen; Dampfnudeln; Kaiserschmarrn; Obatzda; Senfeier; Linsen mit Spätzle|Linseneintopf; Erbsensuppe; Kartoffelsuppe; Hühnerfrikassee; Falscher Hase; Strammer Max; Toast Hawaii; Mettbrötchen|Mett; Rollmops; Matjes; Fischbrötchen; Backfisch; Sülze; Pfannkuchen|Eierkuchen; Germknödel; Stollen|Dresdner Stollen; Grüne Soße|Frankfurter Grüne Soße|Grie Soß; Handkäs mit Musik|Handkäse; Krautwickel|Kohlrouladen; Thüringer Klöße; Arme Ritter; Milchreis; Rote Grütze ||
    Schäufele; Birnen Bohnen und Speck; Kassler; Schupfnudeln; Bubespitzle; Pannfisch; Finkenwerder Scholle; Pfefferpotthast; Halve Hahn; Knipp|Bremer Knipp; Stippgrütze; Panhas; Leberknödel; Saure Zipfel|Blaue Zipfel; Schlachtplatte; Zwiebelrostbraten; Ofenschlupfer; Gaisburger Marsch; Hoppelpoppel; Bauernfrühstück; Schnüsch; Quarkkeulchen; Eierschecke; Pichelsteiner ||
    Tote Oma; Hoorische; Dibbelabbes; Plockfinken; Snirtjebraten; Pfitzauf; Mehlbüdel|Mehlbeutel` },

  { kat: "Essen", text: "Nenne eine Kuchen- oder Tortensorte.", a: `
    Käsekuchen|Cheesecake; Schwarzwälder Kirschtorte; Apfelkuchen; Marmorkuchen ||
    Sachertorte; Streuselkuchen; Zitronenkuchen; Schokoladenkuchen|Schokokuchen; Erdbeerkuchen; Rührkuchen; Gugelhupf|Napfkuchen; Bienenstich; Käsesahnetorte; Donauwelle; Pflaumenkuchen|Zwetschgendatschi|Zwetschgenkuchen; Mohnkuchen; Butterkuchen; Frankfurter Kranz; Nusskuchen; Karottenkuchen|Rüblikuchen|Carrot Cake; Brownies|Brownie ||
    Eierschecke; Linzer Torte; Prinzregententorte; Herrentorte; Friesentorte; Sandkuchen; Baumkuchen; Kalter Hund; Russischer Zupfkuchen|Zupfkuchen; Rhabarberkuchen; Stachelbeerkuchen; Fantakuchen; Maulwurfkuchen; Biskuitrolle; Obstkuchen; Hefezopf; Zebrakuchen; Red Velvet; Pavlova; Quarkkuchen; Spekulatiuskuchen; Tarte Tatin; Tiramisu-Torte ||
    Schneewittchenkuchen; Esterházy-Torte; Dobostorte; Punschtorte; Malakofftorte; Kardinalschnitte; Schmandkuchen; Bratapfeltorte; Holländer Kirschtorte; Sanddorntorte; Zuger Kirschtorte; Engadiner Nusstorte; Mandarinen-Schmand-Kuchen; Wickelkuchen; Mohnstriezel ||
    Leipziger Lerche; Prasselkuchen; Agnes-Bernauer-Torte; Bremer Klaben; Kleckselkuchen` },

  /* ================= SPORT ================= */
  { kat: "Sport", text: "Nenne eine Sportart.", a: `
    Fußball; Basketball; Tennis; Handball; Volleyball; Schwimmen ||
    Eishockey; Golf; Boxen; Leichtathletik; Turnen; Radsport|Radfahren; Skifahren|Ski|Skisport; Tischtennis; Badminton|Federball; Reiten; Rugby; Baseball; American Football|Football; Hockey|Feldhockey; Laufen|Joggen; Formel 1|Motorsport; Klettern|Bouldern; Judo; Karate ||
    Fechten; Rudern; Kanu|Kanufahren; Segeln; Surfen; Wasserball; Snowboard|Snowboarden; Bogenschießen; Ringen; Gewichtheben; Biathlon; Triathlon; Skispringen; Eiskunstlauf; Rodeln; Bob|Bobfahren; Langlauf; Taekwondo; Kickboxen; Darts; Billard; Bowling|Kegeln; Squash; Cricket; Lacrosse; Polo; Minigolf; Tauchen; Skateboarden|Skaten; Parkour; Fallschirmspringen; Paragliding|Gleitschirmfliegen; Bergsteigen; !Schach; Sumo|Sumoringen; Kitesurfen; Windsurfen; Trampolinspringen|Trampolin; Frisbee|Ultimate Frisbee; Boule|Pétanque|Boccia; Faustball; Floorball|Unihockey; Futsal; Beachvolleyball; Synchronschwimmen|Kunstschwimmen; Wasserspringen|Turmspringen; Moderner Fünfkampf; Zehnkampf; Marathon; Curling; Padel; Pickleball ||
    Sepak Takraw; Hurling; Kabaddi; Pelota|Jai Alai; Korfball; Quadball|Quidditch; Eisstockschießen; Boßeln|Bosseln; Rhönradturnen|Rhönrad; Tauziehen; Schwingen; Gaelic Football; Australian Football; Snooker; Teqball; Speedminton|Crossminton; Bandy; Netball; Jugger; Sambo; Capoeira; Kendo; Aikido; Muay Thai|Thaiboxen; Kyudo; Orientierungslauf; Hindernislauf; Stand-up-Paddling|SUP; Drachenbootrennen|Drachenboot; Skijöring; Schlittenhunderennen; Roller Derby; Motoball; Prellball; Korbball; Unterwasserhockey; Kunstradfahren ||
    Schachboxen; Radball; Unterwasserrugby; Hornussen; Klootschießen` },

  { kat: "Sport", text: "Nenne eine olympische Wintersportart oder -disziplin.", aus: 2, a: `
    Skifahren|Ski Alpin; Skispringen; Eishockey; Biathlon ||
    Eiskunstlauf; Langlauf|Skilanglauf; Bob|Bobfahren; Rodeln; Snowboard; Curling; Eisschnelllauf ||
    Skeleton; Nordische Kombination; Freestyle|Ski Freestyle; Shorttrack; Buckelpiste; Skicross; Halfpipe; Slopestyle; Big Air; Snowboardcross; Abfahrt; Slalom; Riesenslalom; Super-G; Eistanz; Paarlauf; Massenstart; Verfolgung; Teamsprint ||
    Skibergsteigen; Aerials|Springen; Parallel-Riesenslalom; Monobob; Doppelsitzer; Teamstaffel; Mixed-Staffel ||
    Militärpatrouille; Skijöring; Speedski` },

  /* ================= MUSIK ================= */
  { kat: "Musik", text: "Nenne ein Musikinstrument.", a: `
    Gitarre; Klavier|Piano; Schlagzeug; Geige|Violine ||
    Flöte; Blockflöte; Querflöte; Trompete; Saxophon|Saxofon; Cello|Violoncello; Bass|E-Bass|Bassgitarre; Harfe; Klarinette; Posaune; Keyboard; Orgel; Akkordeon|Ziehharmonika|Schifferklavier; Mundharmonika; Trommel; E-Gitarre; Tuba; Ukulele ||
    Kontrabass; Bratsche|Viola; Oboe; Fagott; Waldhorn|Horn; Xylophon|Xylofon; Triangel; Banjo; Mandoline; Dudelsack; Pauke; Cembalo; Panflöte; Didgeridoo; Synthesizer; Becken; Tamburin; Bongos|Bongo; Djembe; Kastagnetten; Glockenspiel; Marimba|Marimbaphon; Vibraphon|Vibrafon; Sitar; Balalaika; Maultrommel; Okarina; Melodica|Melodika; Steel Drum|Steelpan; Cajón|Cajon; Harmonium; Tenorhorn; Euphonium; Flügelhorn; Kornett; Piccoloflöte|Piccolo; Bandoneon; Zither; Hackbrett; Laute; Theremin; Kalimba; Handpan|Hang; Rassel|Shaker; Maracas; Gong; Kuhglocke ||
    Sousaphon; Krummhorn; Drehleier; Nyckelharpa; Erhu; Koto; Shamisen; Guzheng; Pipa; Tabla; Sarod; Santur; Oud; Bouzouki; Charango; Kora; Mbira; Udu; Tin Whistle; Bodhrán|Bodhran; Ondes Martenot; Celesta; Clavichord; Spinett; Saz|Bağlama; Duduk; Shakuhachi; Taiko; Gamelan; Angklung; Kazoo; Waschbrett; Singende Säge|Säge; Alphorn; Vuvuzela; Fujara; Kantele; Kontrafagott; Bassetthorn; Englischhorn; Theorbe; Psalter; Stylophone; Mellotron; Otamatone ||
    Glasharmonika; Trumscheit|Tromba Marina; Ophikleide; Serpent; Heckelphon; Hydraulophon` },

  /* ================= SPIELE ================= */
  { kat: "Spiele", text: "Nenne ein Brettspiel.", a: `
    Monopoly; Schach; Mensch ärgere dich nicht; Siedler von Catan|Catan|Die Siedler von Catan ||
    Risiko; Scrabble; Cluedo; Activity; Carcassonne; Dame; Mühle; Backgammon; Trivial Pursuit; Spiel des Lebens; Das verrückte Labyrinth|Labyrinth; Go; Halma; Stratego; Scotland Yard ||
    Malefiz; Zug um Zug; Azul; Pandemie|Pandemic; Kniffel; Codenames; Dixit; 7 Wonders; Splendor; Qwirkle; Villa Paletti; Sagaland; Flügelschlag|Wingspan; Terraforming Mars; Agricola; Puerto Rico; Mahjong; Othello|Reversi; Mancala|Kalaha; Tabu; Twister; Spiel der Türme; Hotel; Fang den Hut ||
    Tikal; El Grande; Brass; Gloomhaven; Twilight Imperium; Die Burgen von Burgund|Burgen von Burgund; Tzolkin; Concordia; Terra Mystica; Through the Ages; Root; Scythe; Arkham Horror; Heroquest|HeroQuest; Hase und Igel; Acquire; Diplomacy; Fanorona; Hnefatafl; Shogi; Xiangqi; Nine Men's Morris; Abalone; Blokus; Quarto; Santorini ||
    Senet; Das königliche Spiel von Ur|Königliches Spiel von Ur; Alquerque; Tablut; Mehen` },

  { kat: "Spiele", text: "Nenne ein Kartenspiel.", a: `
    Uno; Skat; Poker; Mau-Mau|Mau Mau ||
    Doppelkopf; Rommé|Romme; Solitär|Patience; Schwimmen|31|Einunddreißig; Black Jack|Blackjack; Bridge; Canasta; Schafkopf; Phase 10; Wizard; Schwarzer Peter; Quartett; Elfer raus; Skip-Bo ||
    Watten; Binokel; Jass; Tarock; Durak; Bohnanza; Ligretto; Hearts|Herzen; Kemps; Arschloch|Präsident; Speed; Gin Rummy; Whist; Bluff|Mogeln; The Mind; Hanabi; 6 nimmt!; Exploding Kittens; Dobble; Magic|Magic: The Gathering; Yu-Gi-Oh; Pokémon-Sammelkartenspiel|Pokémon TCG; Krieg; Ochs am Berg; Lügen; Halli Galli; Kuhhandel; Love Letter; Saboteur; Munchkin; Dominion; Bang!; Werwolf|Die Werwölfe von Düsterwald ||
    Cribbage; Piquet; Belote; Briscola; Scopa; Klaverjassen; Euchre; Pinochle; Spades; Mus; Écarté; Préférence; Rummy 500; Speed Rummy; Gaigel; Zwicken; Bieten; Mulatschak; Schnapsen|Sechsundsechzig|66 ||
    Bauernskat; Lochen; Grasobern; Brandeln` },

  { kat: "Spiele", text: "Nenne eine Spielkonsole.", a: `
    PlayStation|PS5|PS4|Playstation 5|Playstation 4; Xbox; Nintendo Switch|Switch ||
    Wii; Game Boy|Gameboy; Nintendo 64|N64; Nintendo DS|DS; PlayStation 2|PS2; Super Nintendo|SNES; NES; GameCube; Wii U; PSP; Nintendo 3DS|3DS; Xbox 360; Nintendo Switch 2|Switch 2; Steam Deck ||
    Game Boy Color; Game Boy Advance|GBA; PS Vita|PlayStation Vita; Sega Mega Drive|Mega Drive|Sega Genesis; Dreamcast|Sega Dreamcast; Sega Saturn|Saturn; Atari 2600; Game Gear; Master System; Xbox One; PlayStation 3|PS3; PlayStation 1|PS1|PSX; Xbox Series X|Series X; Xbox Series S|Series S; Nintendo DSi|DSi; Virtual Boy; Ouya; Neo Geo; Commodore 64|C64; Amiga ||
    Atari Jaguar; Atari Lynx; 3DO; CD-i|Philips CD-i; N-Gage|Nokia N-Gage; PC Engine|TurboGrafx-16; Sega 32X|32X; Mega CD|Sega CD; Neo Geo Pocket; WonderSwan; Vectrex; Intellivision; ColecoVision; Magnavox Odyssey|Odyssey; Pokémon Mini; Game & Watch; Playdate; Evercade; Analogue Pocket; 64DD; Atari 7800; Atari 5200 ||
    Gizmondo; Zeebo; Apple Pippin|Pippin; Nuon; Fairchild Channel F|Channel F; Amstrad GX4000|GX4000` },

  { kat: "Spiele", text: "Nenne ein Pokémon der ersten Generation (deutscher Name).", a: `
    Pikachu; Glurak; Bisasam; Schiggy; Glumanda ||
    Mewtu; Mew; Relaxo; Evoli; Gengar; Pummeluff; Enton; Karpador; Garados; Mauzi; Raichu; Turtok; Bisaflor; Lapras; Onix; Ditto; Abra; Rattfratz; Taubsi; Raupy ||
    Glutexo; Schillok; Bisaknosp; Safcon; Smettbo; Hornliu; Kokuna; Bibor; Tauboga; Tauboss; Rattikarl; Habitak; Ibitak; Arbok; Rettan; Sandan; Piepi; Vulpix; Vulnona; Zubat; Golbat; Digda; Kadabra; Simsala; Machollo; Maschock; Machomei; Kleinstein; Georok; Geowaz; Ponita; Gallopa; Flegmon; Lahmus; Magnetilo; Nebulak; Alpollo; Traumato; Krabby; Voltobal; Kicklee; Nockchan; Chaneira; Kangama; Goldini; Sterndu; Starmie; Pantimos; Sichlor; Elektek; Magmar; Pinsir; Tauros; Aquana; Blitza; Flamara; Porygon; Aerodactyl; Arktos; Zapdos; Lavados; Dratini; Dragonir; Dragoran; Snobilikat; Fukano; Arkani ||
    Nidoran; Nidorina; Nidoqueen; Nidorino; Nidoking; Pixi; Knuddeluff; Myrapla; Duflor; Giflor; Paras; Bluzuk; Omot; Digdri; Entoron; Menki; Rasaff; Quapsel; Quappo; Knofensa; Ultrigaria; Sarzenia; Tentacha; Tentoxa; Magneton; Porenta; Dodu; Dodri; Jurob; Jugong; Sleima; Muschas; Austos; Hypno; Kingler; Lektrobal; Owei; Kokowei; Tragosso; Knogga; Schlurp; Smogon; Smogmog; Rihorn; Tangela; Seeper; Seemon; Golking; Rossana; Amonitas; Amoroso; Kabuto; Kabutops; Sandamer ||
    Parasek; Sleimok; Quaputzi; Rizeros` },

  /* ================= TECHNIK & HANDWERK ================= */
  { kat: "Technik", text: "Nenne eine Automarke.", a: `
    BMW; Mercedes|Mercedes-Benz; Audi; VW|Volkswagen; Porsche ||
    Opel; Ford; Toyota; Tesla; Ferrari; Lamborghini; Fiat; Renault; Peugeot; Škoda|Skoda; Seat; Honda; Hyundai; Kia; Mazda; Nissan; Volvo; Smart; Mini; Citroën|Citroen ||
    Dacia; Suzuki; Mitsubishi; Subaru; Chevrolet; Jeep; Land Rover; Jaguar; Bentley; Rolls-Royce; Aston Martin; Maserati; Alfa Romeo; Bugatti; McLaren; Cupra; Lexus; Dodge; Cadillac; Lancia; Trabant|Trabi; Maybach; BYD; Polestar; Alpine; Chrysler; Lotus; Saab; Infiniti; MG; Genesis; Lada; Pagani; Koenigsegg; Wartburg; Lincoln; Buick; Abarth; DS ||
    Rimac; Borgward; Isuzu; Daihatsu; SsangYong|KGM; Tata; Mahindra; Proton; Geely; Nio; Xpeng; Lynk & Co; Hummer; Pontiac; DeLorean; Lucid; Rivian; Fisker; Morgan; TVR; Caterham; Spyker; Ruf; Brabus; Alpina; Barkas; Horch; NSU; DKW; Glas; Messerschmitt; Simca; Talbot; Rover; Austin; Triumph; Holden; Plymouth; Oldsmobile; Datsun; Studebaker; Packard; Lagonda; De Tomaso; Innocenti; Autobianchi; Zastava|Yugo; Moskwitsch; Wolga; Tatra; Hongqi; Chery; Great Wall; Zeekr; Leapmotor; VinFast; Togg; Sono Motors; e.GO ||
    Melkus; Goggomobil; Wiesmann; Artega; Hispano-Suiza` },

  { kat: "Handwerk", text: "Nenne ein Werkzeug.", a: `
    Hammer; Schraubenzieher|Schraubendreher; Säge; Zange ||
    Bohrmaschine|Bohrer; Schraubenschlüssel|Gabelschlüssel; Akkuschrauber; Feile; Meißel; Axt; Beil; Schleifpapier|Sandpapier; Wasserwaage; Zollstock|Meterstab; Maßband; Inbusschlüssel|Inbus; Spachtel; Pinsel; Kelle|Maurerkelle; Hobel; Cuttermesser|Teppichmesser; Schraubstock ||
    Rohrzange; Kombizange; Seitenschneider; Spitzzange; Ringschlüssel; Drehmomentschlüssel; Ratsche|Knarre; Stichsäge; Kreissäge; Kettensäge; Fuchsschwanz; Bügelsäge; Laubsäge; Japansäge; Flex|Winkelschleifer; Schleifmaschine|Schleifer; Lötkolben; Heißklebepistole; Tacker; Nagelpistole; Brecheisen|Kuhfuß|Brechstange; Vorschlaghammer; Gummihammer; Fäustel; Stechbeitel|Stemmeisen|Beitel; Raspel; Schraubzwinge|Zwinge; Anschlagwinkel|Winkel; Lot|Senkblei; Körner; Gewindebohrer; Messschieber|Schieblehre; Bolzenschneider; Abisolierzange; Crimpzange; Spannungsprüfer|Phasenprüfer; Multimeter; Schweißgerät; Spaten; Schaufel; Rechen|Harke; Heckenschere; Hacke ||
    Gehrungssäge; Kappsäge; Oberfräse; Drechselbank; Nietzange|Popnieter; Blechschere; Rohrschneider; Rohrbieger; Entgrater; Kegelsenker|Senker; Gewindeschneider|Schneideisen; Schlagschrauber; Hohleisen; Schnitzmesser; Ziehmesser|Zugmesser; Klopfholz; Fugenkelle; Glättkelle; Zahnspachtel; Richtscheit; Schlagschnur; Spitzeisen; Stockhammer; Latthammer; Klauenhammer; Schlosserhammer; Rollgabelschlüssel|Engländer|Franzose; Wasserpumpenzange|Pumpenzange; Gripzange|Schweißzange; Anreißnadel|Reißnadel ||
    Dechsel|Dächsel; Ziehklinge; Streichmaß; Traufel; Reibahle` },

  /* ================= ZUHAUSE ================= */
  { kat: "Zuhause", text: "Nenne ein Möbelstück.", a: `
    Tisch; Stuhl; Bett; Schrank; Sofa|Couch ||
    Regal; Sessel; Kommode; Hocker; Bank; Schreibtisch; Kleiderschrank; Nachttisch|Nachtschrank; Couchtisch; Bücherregal; Sideboard; Vitrine; Garderobe ||
    Sekretär; Ottomane; Chaiselongue; Récamiere|Recamiere; Hochbett; Etagenbett|Stockbett; Schlafsofa; Sitzsack; Schaukelstuhl; Liegestuhl; Wickelkommode; Wiege; Truhe; Anrichte; Buffet|Büfett; Schminktisch|Frisiertisch; Spiegelschrank; Schuhschrank; Barhocker; Klappstuhl; Bürostuhl; Ohrensessel; Fernsehsessel; Wasserbett; Futon; Paravent; Stehpult; Beistelltisch; Konsole|Konsoltisch; Highboard; Lowboard; Hängeschrank; Wandregal; Eckbank; Kinderbett; Himmelbett; Boxspringbett; Hängematte ||
    Fauteuil; Canapé|Kanapee; Diwan; Schemel; Kredenz; Servierwagen|Teewagen; Pouf|Puff; Bauernschrank; Spind; Zeitungsständer; Etagere; Bettbank; Daybed|Tagesbett; Freischwinger; Lesepult; Kleiderständer; Schreibsekretär; Glasvitrine; Eckschrank; Truhenbank ||
    Vertiko; Psyche; Stummer Diener; Taburett; Bergère` },

  { kat: "Zuhause", text: "Nenne ein Kleidungsstück.", a: `
    Hose; T-Shirt|Shirt; Pullover|Pulli; Jacke; Socken|Socke ||
    Jeans; Hemd; Rock; Kleid; Mantel; Schal; Mütze; Hoodie|Kapuzenpullover; Unterhose; Handschuhe|Handschuh; Bluse; Weste; Cap|Kappe|Basecap; Shorts|kurze Hose; Strumpfhose; BH; Anzug; Krawatte; Gürtel; Jogginghose; Schlafanzug|Pyjama ||
    Leggings; Strickjacke; Sakko|Jackett; Blazer; Trenchcoat; Parka; Anorak; Regenjacke; Poncho; Fleecejacke; Top; Tanktop; Poloshirt|Polohemd; Rollkragenpullover|Rolli; Sweatshirt; Cardigan; Overall; Latzhose; Bademantel; Badehose; Bikini; Badeanzug; Boxershorts; Slip; Unterhemd; Kniestrümpfe; Stiefel; Sandalen; Hausschuhe|Pantoffeln|Latschen; Sneaker|Turnschuhe; Fliege; Hut; Stirnband; Halstuch; Dirndl; Lederhose; Kimono; Sari; Toga; Kilt; Tunika; Kaftan; Bandana; Sturmhaube; Beanie; Schuhe ||
    Mieder; Korsett; Petticoat; Unterrock; Strumpfband; Hosenträger; Frack; Smoking; Gehrock; Kittel; Schürze; Kasack; Janker; Lodenmantel; Cape|Umhang; Stola; Fäustlinge; Pulswärmer; Stulpen; Espadrilles; Clogs; Mokassins; Pantoletten; Galoschen; Holzschuhe|Klompen; Barett; Zylinder; Melone; Fez; Turban; Sombrero; Panamahut; Body; Negligé; Sarong|Pareo; Hakama; Qipao|Cheongsam; Bermudas|Bermudashorts; Caprihose; Culotte; Palazzohose; Haremshose|Pumphose ||
    Wams; Pelerine; Krinoline; Gamaschen; Knickerbocker; Muff` },

  /* ================= KÖRPER ================= */
  { kat: "Körper", text: "Nenne einen Körperteil.", a: `
    Hand; Kopf; Arm; Bein; Fuß; Nase ||
    Auge; Ohr; Mund; Finger; Knie; Bauch; Rücken; Hals; Zeh|Zehe; Schulter; Haare|Haar; Zunge; Zahn; Herz; Ellenbogen|Ellbogen; Brust; Po|Hintern|Gesäß ||
    Ferse; Wade; Oberschenkel; Unterarm; Handgelenk; Knöchel; Stirn; Kinn; Wange|Backe; Augenbraue; Wimper; Lippe; Nacken; Hüfte; Taille; Daumen; Fingernagel|Nagel; Leber; Lunge; Niere; Magen; Darm; Gehirn|Hirn; Schläfe; Kiefer; Gaumen; Achsel|Achselhöhle; Bauchnabel|Nabel; Rippe; Schlüsselbein; Wirbelsäule; Becken; Schienbein; Kniekehle; Handfläche; Fußsohle|Sohle; Ohrläppchen ||
    Nasenflügel; Kehlkopf; Zwerchfell; Milz; Bauchspeicheldrüse; Gallenblase; Blinddarm; Mandeln; Zäpfchen; Steißbein; Brustbein; Schulterblatt; Elle; Speiche; Wadenbein; Kniescheibe; Achillessehne; Trommelfell; Netzhaut; Iris; Pupille; Augenlid|Lid; Grübchen; Nasenloch; Leiste; Fontanelle; Hammer; Adamsapfel ||
    Philtrum; Steigbügel; Amboss; Glabella; Tragus; Lunula` },

  /* ================= KUNST ================= */
  { kat: "Kunst", text: "Nenne eine Farbe.", a: `
    Rot; Blau; Grün; Gelb ||
    Schwarz; Weiß; Orange; Lila; Rosa|Pink; Braun; Grau; Violett; Türkis ||
    Beige; Gold; Silber; Magenta; Cyan; Mintgrün|Mint; Bordeaux|Bordeauxrot; Olivgrün|Oliv; Ocker; Khaki; Petrol; Lavendel; Flieder; Apricot; Creme|Cremeweiß; Marineblau|Navy; Dunkelblau; Hellblau; Himmelblau; Babyblau; Anthrazit; Burgunderrot|Burgund; Korallenrot|Koralle; Lachsrosa|Lachs; Senfgelb; Smaragdgrün|Smaragd; Indigo; Purpur; Karminrot|Karmin; Scharlachrot|Scharlach; Zinnoberrot|Zinnober; Rubinrot; Weinrot; Kirschrot; Ziegelrot; Rostrot|Rost; Bronze; Kupfer; Elfenbein; Sandfarben|Sand; Taupe; Kastanienbraun; Mahagoni; Azurblau|Azur; Kobaltblau; Ultramarin; Königsblau; Stahlblau; Eisblau; Tannengrün; Grasgrün; Moosgrün; Lindgrün; Giftgrün; Neongrün; Zitronengelb; Sonnengelb; Fuchsia; Altrosa; Aubergine; Pflaumenblau ||
    Taubenblau; Ochsenblut; Karmesin|Karmesinrot; Chartreuse; Seladon|Celadon; Mauve; Ecru; Sepia; Umbra; Siena; Kadmiumgelb; Neapelgelb; Krapprot|Krapplack; Berliner Blau|Preußischblau; Nachtblau; Schiefergrau; Mausgrau; Perlweiß; Alabaster; Champagner; Cognac; Feuerrot; Blutrot; Signalrot; Pistaziengrün|Pistazie; Jadegrün|Jade; Malachitgrün; Heliotrop; Honiggelb; Bernstein; Safrangelb; Nilgrün; Kanariengelb; Jägergrün ||
    Mumienbraun; Isabellfarben|Isabell; Schweinfurter Grün; Tyrischer Purpur; Indischgelb; Smalte; Bister; Drachenblut` },

  /* ================= WÖRTER ================= */
  { kat: "Wörter", text: "Nenne ein Wort, das sich auf „Haus“ reimt (keine Wörter, die auf „-haus“ enden).", a: `
    Maus; Laus; raus; aus ||
    Klaus; Schmaus; Graus; Applaus; Strauß; kraus ||
    Braus; heraus; hinaus; voraus; daraus; woraus; durchaus; Fledermaus; Spitzmaus; Feldmaus; Nikolaus; Saus; überaus; jahraus ||
    Blattlaus; Kleiderlaus; Filzlaus; Kopflaus; Leichenschmaus; Ohrenschmaus; Gaumenschmaus; Haselmaus; Wühlmaus; Hausmaus; Rennmaus; Bücherlaus; tagaus; geradeaus ||
    Kehraus; Garaus` },

  { kat: "Wörter", text: "Nenne ein Wort, das sich auf „Hund“ reimt (keine Wörter, die auf „-hund“ enden).", a: `
    Mund; rund; bunt; Grund ||
    Pfund; gesund; Bund; Fund; wund ||
    Schlund; kund; Befund; Spund; Abgrund; Hintergrund; Untergrund; Vordergrund; Schwund; kunterbunt; Burgund; Stund ||
    Verbund; Leumund; Muttermund; Kussmund; Höllenschlund; Ehebund; Freundesbund; Erdenrund; Meeresgrund; Talgrund ||
    Vormund; Lügenmund; Feuerschlund` },

  { kat: "Wörter", text: "Nenne ein Wort, das auf „-zeug“ endet.", a: `
    Flugzeug; Werkzeug; Spielzeug; Fahrzeug ||
    Feuerzeug; Schlagzeug; Zeug; Bettzeug; Grünzeug; Schreibzeug ||
    Nähzeug; Strickzeug; Waschzeug; Rasierzeug; Badezeug; Sportzeug; Schwimmzeug; Putzzeug; Angelzeug; Malzeug; Verbandszeug|Verbandzeug; Teufelszeug; Bastelzeug; Grillzeug; Segelflugzeug; Kraftfahrzeug; Luftfahrzeug; Wasserfahrzeug; Kinderspielzeug; Flickzeug ||
    Viehzeug; Unterzeug; Kleinzeug; Schuhputzzeug; Nachtzeug; Lederzeug; Sattelzeug; Pferdezeug; Kaffeezeug; Teezeug; Frühstückszeug; Schreibwerkzeug; Mundwerkzeug; Feuerwehrfahrzeug; Einsatzfahrzeug; Rettungsfahrzeug; Nutzfahrzeug; Motorfahrzeug; Wasserflugzeug; Kampfflugzeug; Passagierflugzeug ||
    Rüstzeug; Steinzeug; Hebezeug` },

  { kat: "Wörter", text: "Nenne ein Wort, das mit „Schnee“ beginnt.", a: `
    Schneemann; Schneeball; Schneeflocke ||
    Schneesturm; Schneeschuh; Schneekette; Schneeschaufel|Schneeschippe; Schneeengel; Schneewittchen; Schneefall; Schneeballschlacht; Schneeleopard; Schneeeule; Schneehase ||
    Schneedecke; Schneegestöber; Schneeschmelze; Schneeglöckchen; Schneebesen; Schneeräumer|Schneepflug; Schneefräse; Schneekanone; Schneehuhn; Schneeregen; Schneegrenze; Schneebrille; Schneemobil; Schneematsch; Schneewehe; Schneehöhe; Schneetreiben; Schneefeld; schneeweiß|Schneeweiß; schneeblind; Schneeballsystem ||
    Schneekönig; Schneebruch; Schneeziege; Schneemensch; Schneelast; Schneesicherheit; Schneeverwehung; Schneeräumpflicht; Schneebrett; Schneefanggitter; Schneegans; Schneeammer; Schneekristall; Schneesack ||
    Schneeschimmel; Schneealgen; Schneeflohe|Schneefloh` },

  { kat: "Wörter", text: "Nenne ein Wort, das mit „Kopf“ beginnt.", a: `
    Kopfschmerzen|Kopfschmerz; Kopfhörer; Kopfkissen ||
    Kopftuch; Kopfball; Kopfsalat; Kopfstand; Kopfweh; Kopfgeld; Kopfhaut; Kopfnuss ||
    Kopfsprung; Kopfrechnen; Kopfsteinpflaster; Kopfstütze; Kopfende; Kopflaus; Kopfbedeckung; kopfüber; kopflos; Kopfsache; Kopfkino; Kopfzeile; Kopfnote; Kopfschütteln; Kopfteil; Kopfverletzung; Kopfwunde; Kopfjäger; Kopfgeldjäger; Kopfschuss; Kopfform; Kopfarbeit; Kopfnicken; Kopfschmuck ||
    Kopfgeburt; Kopfprämie; Kopfputz; Kopfverband; Kopfstimme; kopflastig; Kopfhöhe; Kopfbewegung; Kopfdichtung; Kopfstein; Kopfmassage; Kopfrasur; Kopfgelenk; Kopfwäsche ||
    Kopffüßer; Kopfbahnhof; Kopfdüngung; Kopfsteuer` },

  /* ================= KULTUR ================= */
  { kat: "Kultur", text: "Nenne ein Märchen der Brüder Grimm.", a: `
    Rotkäppchen; Hänsel und Gretel; Schneewittchen; Aschenputtel ||
    Rapunzel; Dornröschen; Rumpelstilzchen; Frau Holle; Der Froschkönig|Froschkönig; Die Bremer Stadtmusikanten|Bremer Stadtmusikanten; Der Wolf und die sieben jungen Geißlein|Der Wolf und die sieben Geißlein|Die sieben Geißlein; Tischlein deck dich ||
    Schneeweißchen und Rosenrot; Sterntaler|Die Sterntaler; Das tapfere Schneiderlein|Tapferes Schneiderlein; Brüderchen und Schwesterchen; Der süße Brei|Süßer Brei; König Drosselbart; Die Gänsemagd; Der Teufel mit den drei goldenen Haaren; Hans im Glück; Die sechs Schwäne; Die zertanzten Schuhe; Jorinde und Joringel; Das Wasser des Lebens; Vom Fischer und seiner Frau|Der Fischer und seine Frau; Die goldene Gans; Der Hase und der Igel ||
    Das singende springende Löweneckerchen; Der goldene Vogel; Allerleirauh; Das Mädchen ohne Hände; Der Eisenhans|Eisenhans; Die kluge Bauerntochter; Die drei Federn; Die Wichtelmänner; Der Zaunkönig und der Bär; Die Gänsehirtin am Brunnen; Spindel, Weberschiffchen und Nadel; Hans mein Igel; Die Rabe; Der Räuberbräutigam; Gevatter Tod|Der Gevatter Tod; Die Bienenkönigin; Die drei Spinnerinnen; Der arme Müllersbursch und das Kätzchen; Die Kristallkugel; Die zwölf Brüder; Die sieben Raben; Das Eselein; Der gestiefelte Kater ||
    Von dem Machandelboom|Der Machandelboom; Fitchers Vogel; Simeliberg; Das Hirtenbüblein; Doktor Allwissend` },

  { kat: "Arbeit", text: "Nenne einen Beruf.", a: `
    Arzt|Ärztin; Lehrer|Lehrerin; Polizist|Polizistin; Feuerwehrmann|Feuerwehrfrau; Bäcker|Bäckerin ||
    Koch|Köchin; Pilot|Pilotin; Krankenpfleger|Pfleger|Krankenschwester|Pflegefachkraft; Friseur|Friseurin; Tischler|Schreiner; Elektriker; Mechaniker|Kfz-Mechatroniker; Verkäufer|Verkäuferin; Programmierer|Softwareentwickler|Entwickler; Ingenieur|Ingenieurin; Anwalt|Rechtsanwalt|Anwältin; Architekt|Architektin; Zahnarzt|Zahnärztin; Tierarzt|Tierärztin; Maurer; Maler|Malerin; Gärtner|Gärtnerin; Landwirt|Bauer|Bäuerin; Metzger|Fleischer; Kellner|Kellnerin; Busfahrer; Lkw-Fahrer|Berufskraftfahrer; Erzieher|Erzieherin; Journalist|Journalistin; Schauspieler|Schauspielerin; Musiker|Musikerin ||
    Klempner|Installateur; Dachdecker; Schornsteinfeger|Kaminkehrer; Optiker; Apotheker|Apothekerin; Hebamme; Steuerberater; Buchhalter; Bankkaufmann|Bankkauffrau; Notar; Richter|Richterin; Postbote|Briefträger; Bibliothekar; Fotograf; Grafikdesigner; Übersetzer|Dolmetscher; Psychologe|Psychotherapeut; Physiotherapeut; Lokführer; Fluglotse; Flugbegleiter|Stewardess; Soldat; Pfarrer|Priester; Astronaut; Bestatter; Zimmermann; Fliesenleger; Goldschmied; Schneider; Schuster|Schuhmacher; Uhrmacher; Konditor; Winzer; Förster; Fischer; Imker; Tätowierer; Hausmeister; Müllmann; Kassierer; Makler; Influencer ||
    Böttcher|Küfer; Glockengießer; Orgelbauer; Hufschmied; Drechsler; Kürschner; Gerber; Sattler; Korbflechter; Steinmetz; Glasbläser; Schäfer; Senn; Flößer; Nachtwächter; Kammerjäger|Schädlingsbekämpfer; Präparator; Restaurator; Sommelier; Croupier; Souffleur|Souffleuse; Requisiteur; Maskenbildner; Klavierstimmer; Geigenbauer; Bergführer; Leuchtturmwärter; Lotse; Stuntman; Zauberer; Clown; Bauchredner; Puppenspieler; Hutmacher|Modist; Brauer|Bierbrauer; Brenner|Destillateur ||
    Türmer; Seiler; Köhler; Bürstenmacher; Laternenanzünder` },

  /* ================= NATUR ================= */
  { kat: "Natur", text: "Nenne eine Baumart.", a: `
    Eiche; Tanne; Birke; Buche ||
    Fichte; Kiefer|Föhre; Ahorn; Kastanie|Rosskastanie|Esskastanie; Linde; Apfelbaum; Kirschbaum; Palme; Weide|Trauerweide; Pappel; Lärche; Esche; Ulme|Rüster; Eibe ||
    Erle; Hainbuche|Weißbuche; Walnussbaum|Walnuss; Akazie; Robinie; Mammutbaum; Zeder; Zypresse; Olivenbaum|Ölbaum; Feigenbaum; Magnolie; Ginkgo; Eberesche|Vogelbeere; Holunder; Platane; Douglasie; Thuja|Lebensbaum; Wacholder; Hasel|Haselnuss; Birnbaum; Pflaumenbaum; Zitronenbaum; Affenbrotbaum|Baobab; Eukalyptus; Mangrove; Kautschukbaum; Banyan|Banyanbaum; Sequoia ||
    Mehlbeere; Wildbirne; Holzapfel|Wildapfel; Schwarzpappel; Zitterpappel|Espe|Aspe; Salweide|Sal-Weide; Traubenkirsche; Vogelkirsche; Feldahorn; Spitzahorn; Bergahorn; Zirbe|Zirbelkiefer|Arve; Latschenkiefer|Latsche|Bergkiefer; Schwarzkiefer; Weymouthskiefer; Hemlocktanne|Hemlock; Nordmanntanne; Blaufichte|Stechfichte; Sumpfzypresse; Urweltmammutbaum; Tulpenbaum; Trompetenbaum; Götterbaum; Judasbaum; Korkeiche; Steineiche; Roteiche; Zerreiche; Baumhasel; Schwarznuss; Hickory; Pekannussbaum; Drachenbaum; Kapokbaum; Teakbaum|Teak; Ebenholzbaum|Ebenholz; Mahagonibaum|Mahagoni; Balsabaum|Balsa; Sandelholzbaum|Sandelholz; Zimtbaum; Brotfruchtbaum; Kakaobaum ||
    Speierling; Elsbeere; Lederhülsenbaum|Gleditschie; Tupelobaum; Amberbaum; Flatterulme` },

  { kat: "Natur", text: "Nenne eine Blume.", a: `
    Rose; Tulpe; Sonnenblume; Gänseblümchen ||
    Lilie; Orchidee; Nelke; Löwenzahn; Veilchen; Mohn|Mohnblume; Narzisse|Osterglocke; Lavendel; Vergissmeinnicht; Margerite; Kornblume; Hortensie; Dahlie; Krokus; Schneeglöckchen; Maiglöckchen; Geranie; Petunie; Chrysantheme; Iris|Schwertlilie; Hyazinthe; Pfingstrose; Seerose ||
    Lotus|Lotusblume; Edelweiß; Enzian; Schlüsselblume|Primel; Stiefmütterchen; Ringelblume; Kamille; Klee; Butterblume|Hahnenfuß; Glockenblume; Fingerhut; Rittersporn; Lupine; Begonie; Fuchsie; Azalee; Rhododendron; Kamelie; Gerbera; Amaryllis; Weihnachtsstern; Alpenveilchen; Christrose; Clematis|Waldrebe; Jasmin; Flieder; Magnolie; Kirschblüte; Hibiskus; Bougainvillea; Strelitzie|Paradiesvogelblume; Calla; Anemone; Ranunkel; Freesie; Gladiole; Aster; Zinnie; Kapuzinerkresse; Duftwicke|Wicke; Levkoje; Malve; Stockrose; Akelei; Phlox; Sonnenhut; Schafgarbe; Wegwarte; Heidekraut|Erika ||
    Eisenhut; Herbstzeitlose; Leberblümchen; Buschwindröschen; Küchenschelle|Kuhschelle; Frauenschuh; Trollblume; Sumpfdotterblume; Wiesenschaumkraut; Taubnessel; Natternkopf; Nachtkerze; Königskerze; Blutweiderich; Seidelbast; Märzenbecher; Blaustern|Szilla; Traubenhyazinthe|Perlhyazinthe; Kaiserkrone; Zierlauch|Allium; Tränendes Herz; Fleißiges Lieschen; Männertreu; Löwenmäulchen; Ehrenpreis; Mittagsblume; Passionsblume; Venusfliegenfalle; Protea ||
    Titanwurz; Rafflesia; Kokardenblume; Gauklerblume; Mädesüß; Schachbrettblume` },

  { kat: "Natur", text: "Nenne eine Insel.", a: `
    Mallorca; Sylt; Hawaii; Rügen ||
    Sizilien; Kreta; Ibiza; Island; Grönland; Madagaskar; Bali; Teneriffa; Gran Canaria; Sardinien; Korsika; Zypern; Malta; Helgoland; Usedom; Fehmarn; Norderney; Borkum; Juist; Langeoog; Föhr; Amrum; Rhodos; Korfu; Lanzarote; Fuerteventura; Menorca; Kuba; Jamaika; Großbritannien; Irland; Tasmanien; Sri Lanka; Capri ||
    Spiekeroog; Wangerooge; Baltrum; Pellworm; Hiddensee; Poel; Reichenau; Mainau; Lindau; Fraueninsel|Frauenchiemsee; Herreninsel|Herrenchiemsee; Elba; Ischia; Lampedusa; Santorini|Santorin; Mykonos; Naxos; Kos; Lesbos; Samos; Gotland; Öland; Bornholm; Seeland; Fünen; Sansibar; Mauritius; Réunion; Tahiti; Bora Bora; Guadeloupe; Martinique; Barbados; Trinidad; Puerto Rico; Hispaniola; Borneo; Sumatra; Java; Sulawesi; Neuguinea; Hokkaido; Honshu; Kyushu; Shikoku; Okinawa; Taiwan; Hainan; Sachalin; Spitzbergen; Färöer; Shetland; Orkney; Isle of Man; Jersey; Guernsey; Isle of Wight; Skye; Galápagos|Galapagos; Osterinsel|Rapa Nui; Feuerland; Vancouver Island; Neufundland; Baffininsel; Manhattan; Long Island; Alcatraz; Robben Island ||
    Neuwerk; Greifswalder Oie; Vilm; Ummanz; Hooge|Hallig Hooge; Langeneß; Süderoog; Norderoog; Mellum; Minsener Oog; Wörth; Sokotra; Kerguelen; Tristan da Cunha; St. Helena; Pitcairn; Heard; Wake; Lewis ||
    Bouvetinsel; Scharhörn; Trischen; Gröde; Clipperton` }
];
