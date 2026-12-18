/* =========================================================================
   KRILLIARDE – Fragen-Version 3 (gilt im Tagesplan ab Tag #3 = 20.12.2026)
   Themenpaket: Natur, Tiere, Körper, Weltall & Sport
   Format wie in fragen.js. Neue Fragen später NICHT hier dazwischen schieben,
   sondern mit neuer Version anhängen (siehe README „Tagespläne bleiben stabil“).
   ========================================================================= */
window.K = window.K || {};
[
  /* ================= TIERE ================= */
  { kat: "Tiere", text: "Nenne eine Katzenrasse.", a: `
    Perserkatze|Perser; Siamkatze|Siam; Maine Coon; Britisch Kurzhaar|Britisch Kurzhaarkatze|BKH ||
    Europäisch Kurzhaar|EKH|Europäische Kurzhaarkatze; Bengalkatze|Bengal; Sphynx|Sphynxkatze|Nacktkatze|Kanadische Nacktkatze; Ragdoll; Norwegische Waldkatze; Birma|Heilige Birma; Abessinier|Abessinierkatze; Russisch Blau; Savannah; Scottish Fold; Türkisch Angora|Angora|Angorakatze ||
    Burmakatze|Burmese; Orientalisch Kurzhaar; Devon Rex; Cornish Rex; Manx|Manx-Katze; Exotic Shorthair|Exotic; Selkirk Rex; Singapura; Ocicat; Kartäuser|Chartreux; Korat; Balinese|Balinesen; Tonkanese; Somali|Somalikatze; Sibirische Katze|Sibirer; American Shorthair|Amerikanisch Kurzhaar; Ägyptische Mau|Mau; Türkisch Van|Van-Katze; Snowshoe; Munchkin; Toyger; American Curl; Neva Masquerade|Newa Masquerade; Britisch Langhaar|BLH ||
    Japanese Bobtail|Japanischer Bobtail; Kurilen-Bobtail|Kurilian Bobtail; Pixiebob; LaPerm; Don Sphynx|Donskoy; Burmilla; Nebelung; Thaikatze|Thai; Havana Brown; Bombay|Bombay-Katze; Highlander; Cymric; Chausie; Ragamuffin; Napoleon; Serengeti; Cheetoh; Ukrainischer Levkoy ||
    Khao Manee; Lykoi|Werwolfkatze; Sokoke; Peterbald` },

  { kat: "Tiere", text: "Nenne eine Pferderasse.", a: `
    Araber|Araberpferd|Arabisches Vollblut; Shetlandpony|Shetty; Islandpferd|Isländer|Islandpony; Mustang ||
    Haflinger; Friese|Friesenpferd; Lipizzaner; Quarter Horse; Vollblut|Englisches Vollblut; Hannoveraner; Holsteiner; Trakehner; Andalusier|Pura Raza Española|PRE; Fjordpferd|Fjord|Norweger; Clydesdale; Percheron; Appaloosa; Paint Horse; Tinker|Irish Tinker ||
    Oldenburger; Westfale|Westfälisches Warmblut; Rheinisches Kaltblut; Noriker; Schwarzwälder Fuchs|Schwarzwälder; Shire Horse|Shire; Falabella; Camargue-Pferd|Camargue; Welsh Pony|Welsh; Connemara Pony|Connemara; Dartmoor Pony|Dartmoor; Exmoor Pony|Exmoor; Fell Pony; Highland Pony; Paso Fino; Morgan Horse|Morgan; Knabstrupper; Achal-Tekkiner|Akhal-Teke; Criollo; Lusitano; Dülmener Wildpferd|Dülmener; Senner; Konik; Deutsches Reitpony|Reitpony; Berber|Berberpferd; Anglo-Araber; Tennessee Walking Horse|Tennessee Walker ||
    Mangalarga Marchador|Mangalarga; Suffolk Punch; Ardenner; Belgier|Belgisches Kaltblut; Schleswiger Kaltblut|Schleswiger; Jütländer; Frederiksborger; Boulonnais; Freiberger; Garrano; Nonius; Furioso; Kladruber; Gidran; Shagya-Araber|Shagya; Lewitzer; Cleveland Bay; Hackney; Gotlandpony|Gotlandruss; Mérens-Pferd|Mérens; Orlow-Traber|Orlow; Kabardiner; Marwari; Brandenburger; Mecklenburger ||
    Sorraia; Pindos-Pony; Hucul|Huzule; Bosniake` },

  { kat: "Tiere", text: "Nenne eine Raubkatze oder wilde Katzenart.", a: `
    Löwe; Tiger; Leopard; Gepard ||
    Jaguar; Puma|Berglöwe|Silberlöwe|Cougar; Luchs; Schneeleopard; Panther|Schwarzer Panther|Panthera; Wildkatze|Europäische Wildkatze; Ozelot; Karakal|Wüstenluchs; Serval ||
    Nebelparder; Manul|Pallaskatze; Sandkatze; Fischkatze; Rohrkatze; Goldkatze; Marmorkatze; Jaguarundi; Pampaskatze; Iberischer Luchs|Pardelluchs; Rotluchs|Bobcat; Kanadaluchs; Falbkatze|Afrikanische Wildkatze; Schwarzfußkatze; Leopardkatze; Amurtiger|Sibirischer Tiger; Bengalischer Tiger|Königstiger; Sumatra-Tiger; Asiatischer Löwe; Persischer Leopard ||
    Margay|Baumozelot; Kodkod|Chilenische Waldkatze; Tigerkatze|Oncilla; Geoffroy-Katze; Temminckkatze|Asiatische Goldkatze; Borneo-Goldkatze|Bayankatze; Graukatze|Chinesische Bergkatze; Sunda-Nebelparder|Borneo-Nebelparder ||
    Andenkatze; Rostkatze; Flachkopfkatze` },

  { kat: "Tiere", text: "Nenne einen Affen oder Primaten (Art oder Gattung, keine Menschen).", a: `
    Schimpanse; Gorilla; Orang-Utan ||
    Bonobo; Makak|Makake; Rhesusaffe; Gibbon; Pavian; Mandrill; Kapuzineraffe; Brüllaffe; Totenkopfaffe; Lemur; Katta|Ringelschwanzmaki; Berberaffe; Krallenaffe; Siamang; Meerkatze; Langur|Languren; Nasenaffe ||
    Husarenaffe; Dschelada|Blutbrustpavian; Mantelpavian; Spinnenaffe|Klammeraffe; Wollaffe; Nachtaffe|Eulenaffe; Mausmaki; Fingertier|Aye-Aye; Indri; Sifaka; Koboldmaki|Tarsier; Plumplori|Lori; Galago|Buschbaby; Potto; Löwenäffchen|Goldenes Löwenäffchen; Uakari; Guereza|Stummelaffe|Colobus; Schneeaffe|Japanmakake; Berggorilla; Flachlandgorilla; Weißhandgibbon|Lar; Tamarin; Sumatra-Orang-Utan; Borneo-Orang-Utan ||
    Drill; Mangabe; Diana-Meerkatze; Grünmeerkatze; Springaffe|Titi; Zwergseidenäffchen|Fingeraffe; Vari; Wieselmaki; Schweinsaffe; Bartaffe|Wanderu; Hulman|Hanuman-Langur; Schopfmakak|Celebes-Schopfmakak; Goldstumpfnasenaffe|Goldaffe; Saki|Weißkopfsaki; Hulock-Gibbon|Hulock; Wollmaki; Weißbüschelaffe|Weißpinseläffchen ||
    Tapanuli-Orang-Utan; Hamlyn-Meerkatze; Roloway-Meerkatze; Cross-River-Gorilla` },

  { kat: "Tiere", text: "Nenne einen Hai oder Rochen (Art oder Gattung).", a: `
    Weißer Hai|Weißhai; Hammerhai; Tigerhai; Mantarochen|Manta ||
    Walhai; Bullenhai; Riesenhai; Makohai|Mako; Blauhai; Katzenhai; Stechrochen; Adlerrochen; Zitterrochen|Torpedorochen; Sägerochen|Sägefisch; Dornhai; Fuchshai; Engelhai|Meerengel ||
    Schwarzspitzen-Riffhai; Weißspitzen-Riffhai; Ammenhai; Zitronenhai; Grauer Riffhai; Koboldhai; Glatthai; Heringshai; Sandtigerhai|Sandhai; Nagelrochen; Teufelsrochen; Geigenrochen; Glattrochen; Fiedlerrochen; Stierkopfhai|Port-Jackson-Hai; Leopardenhai; Zebrahai; Teppichhai|Wobbegong ||
    Grönlandhai; Hundshai; Sägehai; Gitarrenrochen; Sechskiemenhai|Sechskiemerhai; Schweinshai|Meersau; Seidenhai; Bambushai; Epaulettenhai; Kuckucksrochen; Weißspitzen-Hochseehai|Hochseehai ||
    Kragenhai|Fransenhai; Megamaulhai|Riesenmaulhai; Zigarrenhai; Laternenhai` },
  { kat: "Tiere", text: "Nenne einen Wal oder Delfin (Art oder Gattung).", a: `
    Blauwal; Orca|Schwertwal|Killerwal; Delfin|Delphin; Buckelwal; Pottwal ||
    Grindwal|Pilotwal; Beluga|Weißwal; Narwal; Finnwal; Großer Tümmler|Tümmler; Schweinswal; Zwergwal; Glattwal; Grauwal ||
    Nordkaper; Seiwal; Brydewal; Südkaper; Grönlandwal; Gemeiner Delfin|Gemeiner Delphin; Streifendelfin; Rundkopfdelfin|Rissodelfin; Amazonasdelfin|Boto|Rosa Flussdelfin; Gangesdelfin; Irawadidelfin; Weißschnauzendelfin; Schnabelwal; Zwergpottwal; Zwergschwertwal|Kleiner Schwertwal; Fleckendelfin; Commerson-Delfin; Hectordelfin; Baiji|Chinesischer Flussdelfin; Vaquita|Kalifornischer Schweinswal; La-Plata-Delfin|Franciscana; Bartenwal; Entenwal; Spinnerdelfin; Pazifischer Weißstreifendelfin ||
    Cuvier-Schnabelwal; Baird-Schnabelwal; Blainville-Zweizahnwal; Sowerby-Zweizahnwal; Gervais-Zweizahnwal; True-Zweizahnwal; Hubbs-Zweizahnwal; Brillenschweinswal; Burmeister-Schweinswal; Heaviside-Delfin; Fraser-Delfin; Peale-Delfin; Dunkler Delfin; Tucuxi; Zwergglattwal; Südlicher Entenwal ||
    Omura-Wal; Longman-Schnabelwal; Bahamonde-Schnabelwal; Shepherd-Schnabelwal|Tasmanwal` },

  { kat: "Tiere", text: "Nenne eine Schlange (Art oder Gattung).", a: `
    Kobra; Python|Pythonschlange; Anakonda; Klapperschlange ||
    Boa|Boa constrictor|Abgottschlange; Schwarze Mamba|Mamba; Kreuzotter; Ringelnatter; Schlingnatter|Glattnatter; Königskobra; Königspython|Ballpython; Kornnatter; Viper|Vipern; Seeschlange; Äskulapnatter; Hornotter|Sandotter; Natter ||
    Tigerpython; Netzpython; Teppichpython; Grüner Baumpython; Gabunviper|Gaboon-Viper; Puffotter; Diamantklapperschlange; Sidewinder|Seitenwinder; Kupferkopf|Copperhead; Wassermokassin|Mokassinotter|Cottonmouth; Korallenschlange; Lanzenotter; Buschmeister; Taipan; Inlandtaipan; Braunschlange; Tigerotter; Todesotter; Speikobra|Speischlange; Ägyptische Kobra|Uräusschlange; Brillenschlange|Indische Kobra; Grüne Mamba; Boomslang; Würfelnatter; Vipernatter; Hufeisennatter; Eierschlange; Strumpfbandnatter; Königsnatter|Kingsnake; Milchschlange; Rattenschlange; Steppenviper|Wiesenotter; Aspisviper; Hornviper|Wüstenhornviper; Nasenotter; Sandboa; Regenbogenboa; Hundskopfboa|Hundskopfschlinger; Smaragdboa; Felsenpython; Zwergpython; Bambusotter; Palmlanzenotter ||
    Krait|Bungarus; Kettenviper|Russell-Viper; Nashornviper; Kapkobra; Ringhalskobra; Waldkobra; Monokelkobra; Philippinenkobra; Mojave-Klapperschlange; Mulgaschlange; Blindschlange; Plättchenseeschlange; Schildschwanzschlange; Peitschenschlange; Rautenpython; Madagaskar-Boa; Dumeril-Boa; Peitschennatter; Zornnatter|Gelbgrüne Zornnatter; Katzennatter; Zwergklapperschlange ||
    Tentakelschlange; Sonnenstrahlschlange; Warzenschlange|Elefantenrüsselschlange; Mussurana` },

  { kat: "Tiere", text: "Nenne eine Spinne oder ein anderes Spinnentier (Art, Gattung oder Gruppe).", a: `
    Vogelspinne; Kreuzspinne|Gartenkreuzspinne; Skorpion; Schwarze Witwe; Zecke ||
    Tarantel|Apulische Tarantel; Weberknecht; Hausspinne; Springspinne; Wolfsspinne; Milbe; Krabbenspinne; Zitterspinne|Kellerspinne; Trichternetzspinne; Bananenspinne|Brasilianische Wanderspinne; Einsiedlerspinne|Braune Einsiedlerspinne; Spinnmilbe|Rote Spinne; Hauswinkelspinne ||
    Goliath-Vogelspinne|Goliathspinne; Rotknie-Vogelspinne|Rotknie; Radnetzspinne; Nosferatu-Spinne; Wespenspinne|Tigerspinne; Listspinne|Raubspinne; Varroamilbe|Varroa; Gerandete Jagdspinne; Wasserspinne|Taucherglockenspinne; Kugelspinne; Sechsaugenspinne; Spuckspinne; Sydney-Trichternetzspinne; Falltürspinne; Dornfinger|Ammen-Dornfinger; Zebraspinne; Pfauenspinne; Pseudoskorpion|Bücherskorpion; Kaiserskorpion; Dickschwanzskorpion; Hausstaubmilbe; Krätzemilbe; Herbstmilbe|Grasmilbe; Rote Vogelmilbe; Samtmilbe; Rotrückenspinne|Redback; Holzbock|Gemeiner Holzbock ||
    Mausspinne; Sechsaugen-Sandspinne; Seidenspinne|Nephila; Ameisenspinne; Kürbisspinne; Röhrenspinne; Tapezierspinne; Käsemilbe; Schildzecke; Lederzecke; Zwergspinne; Baldachinspinne; Peitschenskorpion; Haubennetzspinne; Fischernetzspinne ||
    Geißelspinne; Walzenspinne|Kamelspinne; Palpigraden|Tasterläufer` },

  { kat: "Tiere", text: "Nenne einen Schmetterling oder Falter (Art, Gattung oder Familie).", a: `
    Admiral; Zitronenfalter; Monarchfalter|Monarch; Tagpfauenauge|Pfauenauge; Schwalbenschwanz ||
    Kohlweißling; Distelfalter; Kleiner Fuchs; Bläuling|Hauhechelbläuling; Trauermantel; C-Falter; Aurorafalter; Totenkopfschwärmer|Totenkopf; Taubenschwänzchen; Nachtpfauenauge; Apollo|Apollofalter; Seidenspinner; Motte; Schachbrett|Schachbrettfalter; Blauer Morphofalter|Morpho; Atlasspinner|Atlasfalter ||
    Landkärtchen; Segelfalter; Großer Schillerfalter|Schillerfalter; Kaisermantel; Großes Ochsenauge|Ochsenauge; Waldbrettspiel; Mohrenfalter; Perlmuttfalter; Postillon; Brauner Bär; Schwammspinner; Eichenprozessionsspinner; Kleidermotte; Mehlmotte; Lindenschwärmer; Windenschwärmer; Wolfsmilchschwärmer; Weinschwärmer; Ligusterschwärmer; Kiefernschwärmer; Abendpfauenauge; Nonne; Gespinstmotte; Buchsbaumzünsler; Birkenspanner; Frostspanner; Gammaeule; Rotes Ordensband|Ordensband; Eulenfalter; Spanner; Zünsler; Blutströpfchen|Widderchen; Glasflügelfalter; Passionsblumenfalter|Heliconius; Kometenfalter|Madagaskar-Kometenfalter ||
    Schwarzer Apollo; Kleiner Schillerfalter; Feuerfalter|Kleiner Feuerfalter; Dukatenfalter; Zipfelfalter; Scheckenfalter; Mauerfuchs; Großer Fuchs; Rapsweißling; Grünader-Weißling; Kleiner Eisvogel; Großer Eisvogel; Schornsteinfeger; Samtfalter; Hausmutter; Blausieb; Weidenbohrer ||
    Königin-Alexandra-Vogelfalter; Herkulesspinner; Rajah-Brooke-Vogelfalter` },

  { kat: "Tiere", text: "Nenne einen Greifvogel oder eine Eule (Art oder Gattung).", a: `
    Adler; Falke; Bussard; Uhu ||
    Steinadler; Seeadler; Weißkopfseeadler|Weißkopfadler; Habicht; Sperber; Rotmilan; Schleiereule; Waldkauz; Turmfalke; Wanderfalke; Mäusebussard; Schneeeule; Geier; Kondor; Waldohreule; Fischadler; Harpyie; Milan ||
    Weihe; Kauz; Schwarzmilan; Steinkauz; Sperlingskauz; Raufußkauz; Zwergohreule; Sumpfohreule; Kornweihe; Rohrweihe; Wiesenweihe; Baumfalke; Merlin; Gerfalke; Sakerfalke|Würgfalke; Mönchsgeier; Gänsegeier; Bartgeier; Andenkondor; Kalifornischer Kondor; Königsgeier; Wespenbussard; Raufußbussard|Rauhfußbussard; Kaiseradler; Schreiadler; Schlangenadler; Sekretär; Karakara; Lannerfalke; Habichtskauz; Rotfußfalke ||
    Schelladler; Keilschwanzadler; Wahlbergadler; Raubadler; Kampfadler; Steppenadler; Zwergadler; Habichtsadler; Wüstenbussard; Schmutzgeier; Truthahngeier; Gleitaar; Eleonorenfalke; Rötelfalke; Zwergfalke; Lapplandkauz|Bartkauz; Steppenweihe; Adlerbussard; Schreiseeadler; Kappengeier; Ohrengeier; Weißrückengeier; Gaukler; Kronenadler; Sperbereule; Uralkauz; Brillenkauz; Kaninchenkauz; Virginia-Uhu; Fischuhu; Fleckenuhu ||
    Riesenseeadler|Stellers Seeadler; Philippinenadler|Affenadler` },
  { kat: "Tiere", text: "Nenne einen in Mitteleuropa heimischen Singvogel (Art oder Gattung, Spechte zählen auch).", a: `
    Amsel; Spatz|Haussperling|Sperling; Rotkehlchen; Kohlmeise|Meise; Blaumeise ||
    Star; Buchfink|Fink; Specht|Buntspecht; Elster; Eichelhäher|Häher; Zaunkönig; Nachtigall; Lerche|Feldlerche; Schwalbe|Rauchschwalbe; Stieglitz|Distelfink; Grünfink; Zeisig|Erlenzeisig; Dompfaff|Gimpel; Drossel|Singdrossel; Kolkrabe; Rabenkrähe|Krähe; Kleiber ||
    Heckenbraunelle; Bachstelze; Wacholderdrossel; Misteldrossel; Mönchsgrasmücke; Hausrotschwanz; Gartenrotschwanz; Feldsperling; Haubenmeise; Tannenmeise; Sumpfmeise; Schwanzmeise; Dohle; Mehlschwalbe; Girlitz; Bluthänfling|Hänfling; Kernbeißer; Goldammer; Zilpzalp; Fitis; Wintergoldhähnchen; Sommergoldhähnchen; Blaukehlchen; Pirol; Neuntöter; Wasseramsel; Seidenschwanz; Gartenbaumläufer; Waldbaumläufer; Grünspecht; Wendehals; Kreuzschnabel|Fichtenkreuzschnabel; Nebelkrähe; Saatkrähe; Uferschwalbe; Weidenmeise; Halsbandschnäpper; Tannenhäher ||
    Sprosser; Braunkehlchen; Schwarzkehlchen; Steinschmätzer; Trauerschnäpper; Grauschnäpper; Gelbspötter; Teichrohrsänger; Sumpfrohrsänger; Schilfrohrsänger; Gartengrasmücke; Dorngrasmücke; Klappergrasmücke; Sperbergrasmücke; Raubwürger; Ortolan; Grauammer; Rohrammer; Heidelerche; Haubenlerche; Baumpieper; Wiesenpieper; Schafstelze; Gebirgsstelze; Bergfink; Birkenzeisig; Alpenbraunelle; Ringdrossel; Rotdrossel; Mauerläufer; Schwarzspecht; Mittelspecht; Kleinspecht; Grauspecht; Dreizehenspecht; Weißrückenspecht; Beutelmeise; Bartmeise; Alpendohle; Bergpieper; Zippammer; Zaunammer ||
    Rohrschwirl; Feldschwirl; Karmingimpel; Zwergschnäpper; Zitronenzeisig` },

  { kat: "Tiere", text: "Nenne ein in Australien heimisches Tier (eingeschleppte Arten zählen nicht, ausgestorbene schon).", a: `
    Känguru; Koala|Koalabär; Schnabeltier; Dingo ||
    Wombat; Tasmanischer Teufel|Beutelteufel; Ameisenigel|Echidna; Emu; Kookaburra|Lachender Hans; Wallaby; Salzwasserkrokodil|Leistenkrokodil; Kasuar; Quokka; Wellensittich; Kakadu; Beutelwolf|Tasmanischer Tiger; Flughund; Riesenwaran|Perentie; Kragenechse; Bartagame; Dornteufel|Wüstenmoloch ||
    Zuckergleiter|Kurzkopfgleitbeutler; Süßwasserkrokodil|Australien-Krokodil; Buntwaran|Goanna; Brillenpelikan; Nacktnasenwombat; Rotes Riesenkänguru|Rotes Känguru; Graues Riesenkänguru; Baumkänguru; Rattenkänguru; Filander|Pademelon; Felsenkänguru; Fuchskusu|Fuchskuskus|Possum; Numbat|Ameisenbeutler; Beutelmull|Beutelmaulwurf; Quoll|Beutelmarder; Bilby|Kaninchennasenbeutler; Langnasenbeutler|Bandicoot; Leierschwanz; Laubenvogel; Blauzungenskink; Taipan; Braunschlange; Tigerotter; Trichternetzspinne; Seewespe|Würfelqualle; Blauringkrake|Blauring-Oktopus; Regenbogenlori|Allfarblori; Rosakakadu|Galah; Nymphensittich; Gouldamadine; Zwergpinguin|Feenpinguin; Brillenflughund ||
    Fleckenbeutelmarder|Tüpfelbeutelmarder; Bettong; Potoroo; Bergkänguru|Wallaroo; Sumpfwallaby; Lumholtz-Baumkänguru; Schwarzer Schwan; Brolga|Brolgakranich; Jabiru|Riesenstorch; Gelbhaubenkakadu; Gang-Gang-Kakadu; Königssittich; Rosella|Rosellasittich; Stummelschwanzskink|Tannenzapfenechse|Shingleback; Buschhuhn|Thermometerhuhn; Queensland-Lungenfisch|Australischer Lungenfisch; Murray-Dorsch; Graukopf-Flughund; Rotrückenspinne|Redback; Diprotodon; Beutellöwe|Thylacoleo ||
    Haarnasenwombat; Honigbeutler|Rüsselbeutler; Mulgara; Pygmäengleitbeutler|Zwerggleitbeutler` },

  { kat: "Tiere", text: "Nenne eine Amphibie (Art, Gattung oder Gruppe).", a: `
    Frosch; Kröte; Salamander; Molch ||
    Feuersalamander; Laubfrosch; Erdkröte; Grasfrosch; Teichfrosch; Axolotl; Kammmolch; Ochsenfrosch; Pfeilgiftfrosch; Wasserfrosch; Teichmolch; Bergmolch|Alpenmolch; Unke; Olm|Grottenolm; Riesensalamander ||
    Gelbbauchunke; Rotbauchunke; Kreuzkröte; Wechselkröte; Knoblauchkröte; Fadenmolch; Moorfrosch; Springfrosch; Seefrosch; Geburtshelferkröte; Alpensalamander; Agakröte; Goliathfrosch; Krallenfrosch; Wabenkröte|Surinamkröte; Rotaugenlaubfrosch; Glasfrosch; Blindwühle|Schleichenlurch; Tomatenfrosch; Hornfrosch|Pacman-Frosch; Schlammteufel|Hellbender; Erdbeerfröschchen|Erdbeerfrosch; Tigersalamander; Chinesischer Riesensalamander; Japanischer Riesensalamander; Marmormolch; Brillensalamander; Blauer Pfeilgiftfrosch; Schrecklicher Pfeilgiftfrosch|Schrecklicher Blattsteiger; Froschlurch; Schwanzlurch ||
    Rippenmolch; Pyrenäen-Gebirgsmolch; Höhlensalamander; Furchenmolch; Armmolch; Aalmolch; Harlekinfrosch|Harlekinkröte; Goldfröschchen|Goldene Mantella ||
    Darwinfrosch; Goldkröte; Magenbrüterfrosch` },

  { kat: "Tiere", text: "Nenne ein Nagetier (Art, Gattung oder Gruppe).", a: `
    Maus; Ratte; Hamster; Meerschweinchen; Eichhörnchen ||
    Biber; Chinchilla; Rennmaus|Gerbil; Stachelschwein; Murmeltier; Nutria|Biberratte|Sumpfbiber; Capybara|Wasserschwein; Bisamratte|Bisam; Feldmaus; Hausmaus; Wanderratte; Haselmaus; Siebenschläfer; Präriehund; Streifenhörnchen|Chipmunk; Lemming; Wühlmaus; Goldhamster; Nacktmull; Feldhamster; Ziesel; Degu; Flughörnchen; Zwerghamster ||
    Grauhörnchen; Gartenschläfer; Rötelmaus; Schermaus|Wasserratte|Ostschermaus; Farbmaus; Mara; Aguti|Agouti; Paka; Taschenratte; Springmaus; Stachelmaus; Baumstachler; Springhase; Riesenhörnchen; Erdhörnchen; Backenhörnchen; Hausratte|Schwarzratte; Waldmaus; Gelbhalsmaus; Brandmaus; Zwergmaus; Erdmaus; Kängururatte; Dornmaus ||
    Dsungarischer Zwerghamster|Dsungare; Campbell-Zwerghamster; Roborowski-Zwerghamster; Rosahamster; Mongolische Rennmaus|Wüstenrennmaus; Fettschwanz-Rennmaus; Birkenmaus; Hamsterratte|Gambia-Riesenhamsterratte; Ährenmaus; Schneemaus; Kurzohrmaus; Graumull; Blindmull; Berglemming; Waldlemming; Hutia; Tuco-Tuco; Gundi; Viscacha|Chinchillaratte ||
    Pakarana; Laotische Felsenratte|Kha-Nyou` },

  { kat: "Tiere", text: "Nenne die Bezeichnung für ein Tierjunges.", a: `
    Welpe; Küken; Kalb; Fohlen|Füllen; Lamm ||
    Ferkel; Kitz|Rehkitz; Zicklein|Gitzi; Kätzchen|Kitten; Frischling; Kaulquappe; Jungtier; Lämmchen; Häschen|Junghase; Jungvogel ||
    Heuler; Joey; Gössel; Entlein; Glasaal; Larve; Raupe; Made; Hirschkalb; Nestling; Brut|Fischbrut; Jungfisch; Spanferkel; Jährling; Kälbchen ||
    Fingerling; Setzling; Schlüpfling; Ästling; Nymphe ||
    Überläufer` },

  { kat: "Tiere", text: "Nenne einen Tierlaut als Verb (also wie ein Tier „sprechen“ kann).", a: `
    bellen; miauen; muhen; wiehern; quaken ||
    grunzen; brüllen; zwitschern; krähen; schnattern; gackern; blöken; meckern; summen; brummen; heulen; knurren; zirpen; fauchen; schnurren; piepsen|piepen; quieken; gurren; zischen; iahen|iaen; schreien ||
    röhren; trompeten; krächzen; schnauben; fiepen; pfeifen; kläffen; jaulen; winseln; trillern; flöten; tirilieren; glucken; kreischen; singen; klappern; girren; zetern; maunzen|mauzen; wuffen; tschilpen; surren ||
    keckern; quäken; schmettern; trällern; blaffen; bläken ||
    quarren; schnarren; kollern` },
  /* ================= NATUR ================= */
  { kat: "Natur", text: "Nenne eine Zimmerpflanze.", a: `
    Monstera|Fensterblatt; Kaktus; Orchidee; Gummibaum; Aloe Vera|Aloe ||
    Ficus|Birkenfeige|Benjamini; Yucca|Palmlilie; Drachenbaum; Geldbaum|Pfennigbaum; Bogenhanf|Sansevieria|Schwiegermutterzunge; Zimmerlinde; Grünlilie; Efeutute|Pothos; Philodendron; Usambaraveilchen; Weihnachtsstern; Amaryllis; Alpenveilchen|Zyklame; Elefantenfuß; Zamioculcas|Glücksfeder; Dieffenbachie; Kentiapalme|Kentia|Zimmerpalme; Sukkulente ||
    Azalee; Begonie; Kalanchoe|Flammendes Käthchen; Anthurie|Flamingoblume; Einblatt|Spathiphyllum|Friedenslilie; Korbmarante|Maranta|Gebetspflanze; Weihnachtskaktus|Schlumbergera; Venusfliegenfalle; Bromelie; Echeveria; Hoya|Wachsblume; Tradescantia|Dreimasterblume; Goldfruchtpalme|Areca; Zimmertanne|Norfolktanne; Pilea|Ufopflanze; Peperomie; Fittonia|Mosaikpflanze; Alocasia|Pfeilblatt|Elefantenohr; Calathea; Bubikopf; Zimmerefeu|Efeu; Schusterpalme|Aspidistra; Strahlenaralie|Schefflera; Nepenthes|Kannenpflanze; Kaffeepflanze; Zitrusbäumchen; Clivie|Riemenblatt; Agave; Hibiskus|Roseneibisch; Glücksbambus|Zimmerbambus; Nestfarn; Gardenie; Jasmin; Passionsblume; Zimmerrebe|Cissus; Lebende Steine|Lithops ||
    Aeonium; Haworthia; Purpurtute; Frauenhaarfarn; Boston-Farn|Schwertfarn; Zimmerahorn|Abutilon; Stephanotis|Kranzschlinge; Bonsai; Zyperngras; Zimmerbanane|Bananenpflanze; Glücksklee; Kolbenfaden|Aglaonema; Kroton|Wunderstrauch; Kolumnee|Goldfischpflanze; Tillandsie|Luftpflanze; Schmetterlingsorchidee|Phalaenopsis; Christusdorn; Mimose; Gloxinie; Glückskastanie|Pachira; Guzmanie ||
    Stapelie|Aasblume; Rhipsalis|Binsenkaktus; Ctenanthe; Aechmea|Lanzenrosette` },

  { kat: "Natur", text: "Nenne eine Giftpflanze.", a: `
    Tollkirsche; Fingerhut|Digitalis; Eisenhut|Blauer Eisenhut; Goldregen; Eibe ||
    Herbstzeitlose; Oleander; Maiglöckchen; Schierling|Gefleckter Schierling; Stechapfel; Bilsenkraut; Seidelbast; Rizinus|Wunderbaum; Engelstrompete; Christrose|Schneerose; Buchsbaum; Riesenbärenklau|Herkulesstaude; Thuja|Lebensbaum; Efeu; Narzisse; Rhododendron; Dieffenbachie ||
    Wasserschierling; Rittersporn; Akelei; Pfaffenhütchen; Stechpalme; Kirschlorbeer; Aronstab; Hahnenfuß; Sumpfdotterblume; Schöllkraut; Wolfsmilch; Bittersüßer Nachtschatten|Bittersüß; Schwarzer Nachtschatten; Zaunrübe; Schneeball; Hortensie; Lupine; Jakobskreuzkraut|Kreuzkraut; Sadebaum; Weißer Germer|Germer; Tabak; Alraune; Schlafmohn|Mohn; Seidenpflanze; Azalee; Weihnachtsstern; Einbeere; Liguster; Robinie|Scheinakazie; Alpenveilchen; Grüne Nieswurz; Heckenkirsche ||
    Giftsumach|Poison Ivy; Blauregen|Glyzine; Kermesbeere; Hundspetersilie|Gartenschierling; Sumpfporst; Alpenrose; Tränendes Herz; Jerusalemkirsche|Korallenkirsche; Adlerfarn; Wurmfarn; Rainfarn; Lerchensporn; Tollkraut|Scopolia; Gelsemium|Gelber Jasmin ||
    Brechnuss|Strychninbaum; Pfeilgiftbaum|Upasbaum; Manchinelbaum|Manzanillo; Paternostererbse|Jequirity` },

  { kat: "Natur", text: "Nenne eine Wolkengattung, Wolkenart oder eine andere Wolkenform (Fachbegriff oder deutscher Name).", a: `
    Cumulus|Kumulus|Haufenwolke; Cirrus|Zirrus|Federwolke; Cumulonimbus|Kumulonimbus|Gewitterwolke; Schäfchenwolke; Stratus|Schichtwolke ||
    Nimbostratus|Regenwolke; Altocumulus; Stratocumulus; Cirrocumulus; Cirrostratus|Schleierwolke; Altostratus; Lenticularis|Linsenwolke|Lentikularis; Mammatus|Mamma|Beutelwolke|Mammatuswolke; Nebel; Cumulus congestus|Congestus; Cumulus humilis|Humilis|Schönwetterwolke; Nimbus ||
    Arcus|Schelfwolke|Böenkragen; Volutus|Rollwolke; Murus|Wallwolke|Mauerwolke; Pileus|Hutwolke|Kappenwolke; Fallstreifen|Virga; Hochnebel; Cumulus mediocris|Mediocris; Fractus|Fetzenwolke; Fluctus|Kelvin-Helmholtz-Wolke|Wogenwolke; Undulatus|Wellenwolke; Radiatus; Castellanus|Türmchenwolke; Floccus; Perlmuttwolke|Polare Stratosphärenwolke; Tuba|Rüsselwolke|Trichterwolke; Kondensstreifen|Kontrail; Incus|Amboss|Ambosswolke; Asperitas|Asperatus; Flammagenitus|Pyrocumulus|Feuerwolke|Brandwolke; Leuchtende Nachtwolke|Nachtleuchtende Wolke; Föhnwolke|Föhnmauer ||
    Fibratus; Uncinus; Spissatus; Calvus; Capillatus; Nebulosus; Stratiformis; Velum; Pannus; Flumen; Praecipitatio; Intortus; Vertebratus; Duplicatus; Translucidus; Opacus; Perlucidus; Lacunosus; Homomutatus ||
    Cavum|Fallstreifenloch; Cauda|Schwanzwolke; Cataractagenitus; Silvagenitus; Homogenitus` },

  { kat: "Natur", text: "Nenne ein Erdzeitalter (Äon, Ära, Periode oder Epoche der Erdgeschichte).", a: `
    Jura; Kreide; Trias; Eiszeit|Eiszeitalter ||
    Karbon; Perm; Devon; Silur; Ordovizium; Kambrium; Tertiär; Quartär; Paläozoikum|Erdaltertum; Mesozoikum|Erdmittelalter; Känozoikum|Erdneuzeit; Pleistozän; Holozän; !Anthropozän ||
    Miozän; Pliozän; Eozän; Oligozän; Paläozän; Neogen; Paläogen; Präkambrium; Archaikum; Proterozoikum; Hadaikum; Phanerozoikum; Ediacarium; Dogger|Brauner Jura|Mitteljura; Malm|Weißer Jura|Oberjura; Lias|Schwarzer Jura|Unterjura; Unterkreide; Oberkreide; Buntsandstein; Muschelkalk; Keuper; Rotliegend; Zechstein; Mississippium; Pennsylvanium ||
    Cryogenium; Tonium; Stenium; Ectasium; Calymmium; Orosirium; Statherium; Rhyacium; Siderium; Paläoproterozoikum; Mesoproterozoikum; Neoproterozoikum; Eoarchaikum; Paläoarchaikum; Mesoarchaikum; Neoarchaikum; Cisuralium; Guadalupium; Lopingium; Terreneuvium; Miaolingium; Furongium ||
    Llandovery; Wenlock; Ludlow; Pridolium|Pridoli` },

  { kat: "Natur", text: "Nenne ein Biom, einen Lebensraum oder ein Ökosystem.", a: `
    Regenwald|Tropischer Regenwald|Urwald; Wüste; Savanne; Tundra; Korallenriff|Riff ||
    Taiga|Borealer Nadelwald; Steppe; Wald; Wiese; Moor; Sumpf; Mangrovenwald|Mangroven; Dschungel; Tiefsee; Arktis; Antarktis; Watt|Wattenmeer; Heide; Prärie; Pampa; Hochgebirge|Gebirge; Meer|Ozean; See; Fluss; Laubwald; Nadelwald; Mischwald; Küste; Polargebiet|Polarregion; Eiswüste; Oase; Teich ||
    Hochmoor; Niedermoor; Auenwald|Aue|Auwald; Bergwald; Alm|Almwiese; Feuchtgebiet; Trockenrasen; Magerrasen; Schilfgürtel|Röhricht; Salzwiese; Düne|Dünenlandschaft; Höhle; Nebelwald; Lorbeerwald; Hartlaubwald|Macchia|Maquis; Garrigue; Chaparral; Fynbos; Dornsavanne; Monsunwald; Gletscher; Permafrost; Tiefseegraben; Hydrothermalquelle|Schwarzer Raucher; Seegraswiese|Seegras; Kelpwald|Tangwald; Flussdelta|Delta; Ästuar|Flussmündung; Lagune; Atoll; Streuobstwiese; Acker|Ackerland; Hecke|Wallhecke; Brackwasser; Bach; Quelle ||
    Cerrado; Caatinga; Llanos; Pantanal; Chaco|Gran Chaco; Mallee; Halbwüste; Sahel; Veld; Waldtundra; Kältesteppe; Gebirgstundra; Krummholzzone|Krummholz; Hochstaudenflur; Moorwald; Bruchwald; Weichholzaue; Hartholzaue; Wacholderheide; Silbergrasflur; Tiefseeberg; Abyssal|Abyssalebene; Kaltwasserkorallenriff; Salzsee; Sandwatt; Schlammwatt ||
    Páramo; Puna; Alvar; Machair` },

  { kat: "Natur", text: "Nenne eine Energiequelle oder einen Energieträger.", a: `
    Sonnenenergie|Solarenergie|Sonne|Solar; Windenergie|Windkraft|Wind; Kohle; Atomenergie|Kernenergie|Atomkraft|Kernkraft ||
    Erdöl|Öl; Erdgas|Gas; Wasserkraft|Wasserenergie|Wasser; Biomasse|Bioenergie; Geothermie|Erdwärme; Holz|Brennholz; Braunkohle; Steinkohle; Wasserstoff; Biogas; Benzin; Diesel; Strom|Elektrizität; Torf; Gezeitenenergie|Gezeitenkraft; Photovoltaik; Kernfusion ||
    Heizöl; Flüssiggas|LPG|Autogas; Flüssigerdgas|LNG; Biodiesel; Bioethanol|Ethanol; Methan; Holzpellets|Pellets; Hackschnitzel; Kerosin; Uran; Wellenenergie|Wellenkraft; Solarthermie; Koks; Briketts|Brikett; Ölschiefer; Teersand|Ölsand; Schiefergas; Grubengas; Klärgas|Deponiegas; Fernwärme; Abwärme; Müll|Abfall; Muskelkraft; Pflanzenöl|Rapsöl; Propan; Butan; Anthrazit; Schweröl ||
    Deuterium; Tritium; Gichtgas; Kokereigas; Kuhdung|Dung; Strömungsenergie|Meeresströmung; Biokraftstoff; E-Fuels|Synthetischer Kraftstoff ||
    Thorium; Methanhydrat|Gashydrat; Osmosekraft|Salzgradientenenergie; Meereswärmeenergie|OTEC` },
  /* ================= KÖRPER & MEDIZIN ================= */
  { kat: "Körper", text: "Nenne eine medizinische Fachrichtung oder einen Facharzt.", a: `
    Chirurg|Chirurgie; Kinderarzt|Pädiater|Pädiatrie|Kinderheilkunde; Zahnarzt|Zahnmedizin; Augenarzt|Ophthalmologie|Augenheilkunde; Frauenarzt|Gynäkologe|Gynäkologie ||
    Hausarzt|Allgemeinmedizin|Allgemeinmediziner; Orthopäde|Orthopädie; Kardiologe|Kardiologie|Herzarzt; Hautarzt|Dermatologe|Dermatologie; Neurologe|Neurologie; Radiologe|Radiologie; Urologe|Urologie; HNO-Arzt|HNO|Hals-Nasen-Ohren-Arzt; Psychiater|Psychiatrie; Anästhesist|Anästhesie|Narkosearzt; Internist|Innere Medizin; Notarzt|Notfallmedizin; Onkologe|Onkologie; Gastroenterologe|Gastroenterologie; Pathologe|Pathologie ||
    Endokrinologe|Endokrinologie; Nephrologe|Nephrologie; Pneumologe|Pneumologie|Lungenarzt; Rheumatologe|Rheumatologie; Geriater|Geriatrie; Hämatologe|Hämatologie; Immunologe|Immunologie; Neurochirurg|Neurochirurgie; Unfallchirurg|Unfallchirurgie; Plastischer Chirurg|Plastische Chirurgie; Kieferorthopäde|Kieferorthopädie; Kieferchirurg|Mund-Kiefer-Gesichtschirurgie; Gerichtsmediziner|Rechtsmedizin; Sportmediziner|Sportmedizin; Palliativmediziner|Palliativmedizin; Intensivmediziner|Intensivmedizin; Allergologe|Allergologie; Virologe|Virologie; Herzchirurg|Herzchirurgie; Gefäßchirurg|Gefäßchirurgie; Kinderchirurg|Kinderchirurgie; Tropenmediziner|Tropenmedizin; Mikrobiologe|Mikrobiologie ||
    Neonatologe|Neonatologie; Proktologe|Proktologie; Phlebologe|Phlebologie; Angiologe|Angiologie; Androloge|Andrologie; Nuklearmediziner|Nuklearmedizin; Arbeitsmediziner|Arbeitsmedizin; Transfusionsmedizin; Labormedizin|Laborarzt; Humangenetiker|Humangenetik; Strahlentherapeut|Strahlentherapie; Schlafmediziner|Schlafmedizin; Reproduktionsmediziner|Reproduktionsmedizin; Psychosomatik; Kinderkardiologe|Kinderkardiologie; Pharmakologe|Pharmakologie; Hygienearzt|Hygiene; Psychotherapeut|Psychotherapie; Diabetologe|Diabetologie; Infektiologe|Infektiologie; Hepatologe|Hepatologie; Kinder- und Jugendpsychiater|Kinderpsychiater|Kinder- und Jugendpsychiatrie ||
    Phoniatrie|Stimmarzt; Pädaudiologie; Neuropathologie; Venerologie; Balneologie` },

  { kat: "Körper", text: "Nenne eine Infektionskrankheit (durch Viren, Bakterien, Pilze oder Parasiten).", a: `
    Grippe|Influenza; Corona|Covid|Covid-19|Coronavirus; Masern; Erkältung|Schnupfen|Grippaler Infekt; Pest ||
    Malaria; Tuberkulose|TBC|Schwindsucht; Cholera; Windpocken|Varizellen; Röteln; Mumps; Keuchhusten|Pertussis; Scharlach; Tollwut|Rabies; Tetanus|Wundstarrkrampf; Typhus; Ebola; HIV|AIDS; Syphilis|Lues; Pocken; Lungenentzündung|Pneumonie; Hepatitis; Gelbfieber; Herpes; Meningitis|Hirnhautentzündung; Kinderlähmung|Polio|Poliomyelitis; Diphtherie; Lepra|Aussatz; Borreliose|Lyme-Borreliose; Dengue|Denguefieber; Zika ||
    Tripper|Gonorrhö; Chlamydien; Mononukleose|Pfeiffersches Drüsenfieber|Kusskrankheit; FSME|Frühsommer-Meningoenzephalitis; Salmonellose|Salmonellen; Norovirus; Magen-Darm-Infekt|Magen-Darm-Grippe|Gastroenteritis; Rotavirus; Sepsis|Blutvergiftung; Warzen; Gürtelrose|Herpes Zoster; Lippenherpes; Feigwarzen|HPV; Mpox|Affenpocken; Marburg-Fieber|Marburg; Lassafieber|Lassa; Legionellen|Legionärskrankheit; Listeriose; Botulismus; Milzbrand|Anthrax; Brucellose; Q-Fieber; Toxoplasmose; Fußpilz; Krätze; Kopfläuse; Bindehautentzündung; Mittelohrentzündung; Blasenentzündung|Harnwegsinfekt; Mandelentzündung|Angina; Ringelröteln; Dreitagefieber; Hand-Fuß-Mund-Krankheit; Soor; Nagelpilz; Schweinegrippe; Vogelgrippe; Spanische Grippe; SARS; MERS; Schlafkrankheit; Chagas-Krankheit|Chagas; Leishmaniose; Bilharziose|Schistosomiasis; Flussblindheit|Onchozerkose; Chikungunya; West-Nil-Fieber; Beulenpest|Lungenpest; Fleckfieber; Leptospirose|Weil-Krankheit; Tularämie|Hasenpest; Ruhr|Amöbenruhr|Shigellose; Paratyphus; Bandwurm; Madenwurm; Wundrose|Erysipel; Borkenflechte|Impetigo ||
    Elefantiasis|Lymphatische Filariose; Trachom; Rückfallfieber; Rotz; Melioidose; Guineawurm; Hakenwurm; Giardiasis|Giardia; Hantavirus; Zytomegalie|CMV; Parvovirus; Candidose|Candida; Aspergillose; Kryptokokkose; Rifttalfieber; Krim-Kongo-Fieber; Gasbrand ||
    Buruli-Ulkus; Frambösie; Nipah-Fieber|Nipah` },

  /* ================= WELTALL ================= */
  { kat: "Weltall", text: "Nenne einen Stern mit Eigennamen (auch die Sonne zählt).", a: `
    Sonne; Polarstern|Polaris|Nordstern; Sirius ||
    Beteigeuze|Betelgeuse; Wega|Vega; Rigel; Aldebaran; Antares; Arktur|Arcturus; Capella|Kapella; Proxima Centauri; Alpha Centauri|Rigil Kentaurus|Rigil Kent; Deneb; Atair|Altair; Prokyon|Procyon; Spica; Pollux; Kastor|Castor; Regulus; Mizar; Alkor|Alcor ||
    Algol; Mira; Canopus|Kanopus; Achernar; Hadar; Bellatrix; Fomalhaut; Eltanin; Thuban; Dubhe; Alphard; Mirach; Sadr; Albireo; Markab; Denebola; Alkaid|Benetnasch; Alioth; Alnitak; Alnilam; Mintaka; Saiph; Algieba; Kochab; Adhara; Wezen; Mirzam; Alhena; Shaula; Nunki; Rasalhague; Alphecca|Gemma; Alpheratz|Sirrah; Hamal; Menkar ||
    Barnards Pfeilstern|Barnards Stern; Acrux; Gacrux; Mimosa|Becrux; Atria; Peacock; Alnair; Avior; Miaplacidus; Suhail; Elnath; Rasalgethi; Kornephoros; Enif; Scheat; Caph; Schedar|Schedir; Ruchbah; Arneb; Naos; Pherkad; Menkalinan; Sadalsuud; Sadalmelik; Kaus Australis; Sargas; Dschubba; Acrab|Graffias; Zubenelgenubi; Zubeneschamali; Unukalhai; Vindemiatrix; Porrima; Zavijava; Algenib; Almach; Mirfak; Alcyone; Merope; Maia; Electra; Taygeta; Celaeno; Asterope; Pleione; Alderamin; Alfirk; Errai; Gienah; Algorab; Muphrid; Seginus; Nekkar; Izar; Cor Caroli; Chara; Talitha; Phecda|Phad; Megrez; Merak; Sheratan; Mesarthim; Tarazed; Alshain; Sulafat; Sheliak; Ascella; Dabih; Ankaa; Diphda; Baten Kaitos ||
    Rotanev; Sualocin; Zibal; Alsephina; Kraz; Toliman` },

  /* ================= SPORT ================= */
  { kat: "Sport", text: "Nenne einen Fußballverein, der in der 1. Fußball-Bundesliga der Männer spielt oder schon einmal gespielt hat.", a: `
    Bayern München|FC Bayern|Bayern; Borussia Dortmund|BVB|Dortmund; FC Schalke 04|Schalke 04|Schalke|S04; Bayer Leverkusen|Bayer 04 Leverkusen|Leverkusen|Bayer; RB Leipzig|Leipzig ||
    Werder Bremen|Werder|Bremen; Hamburger SV|HSV|Hamburg; Eintracht Frankfurt|Frankfurt|SGE; VfB Stuttgart|Stuttgart; VfL Wolfsburg|Wolfsburg; Borussia Mönchengladbach|Gladbach|Mönchengladbach; Hertha BSC|Hertha; 1. FC Köln|FC Köln|Köln; Hannover 96|Hannover; FC Augsburg|Augsburg; 1. FSV Mainz 05|Mainz 05|Mainz; TSG Hoffenheim|TSG 1899 Hoffenheim|Hoffenheim; SC Freiburg|Freiburg; 1. FC Union Berlin|Union Berlin|Union; FC St. Pauli|St. Pauli; Fortuna Düsseldorf|Düsseldorf ||
    1. FC Nürnberg|Nürnberg|Club; Hansa Rostock|Rostock; Arminia Bielefeld|Bielefeld; VfL Bochum|Bochum; 1. FC Kaiserslautern|Kaiserslautern|FCK|Lautern; Eintracht Braunschweig|Braunschweig; MSV Duisburg|Duisburg; Karlsruher SC|Karlsruhe|KSC; SV Darmstadt 98|Darmstadt 98|Darmstadt; 1. FC Heidenheim|Heidenheim; SC Paderborn 07|Paderborn; FC Ingolstadt 04|FC Ingolstadt|Ingolstadt; SpVgg Greuther Fürth|Greuther Fürth|Fürth; Energie Cottbus|Cottbus; TSV 1860 München|1860 München|Sechzig; Dynamo Dresden|Dresden; Alemannia Aachen|Aachen; Holstein Kiel|Kiel; SV Elversberg|Elversberg; Rot-Weiss Essen|Essen; KFC Uerdingen|Bayer Uerdingen|Uerdingen; SV Waldhof Mannheim|Waldhof Mannheim|Waldhof; Kickers Offenbach|Offenbach; SG Wattenscheid 09|Wattenscheid ||
    SSV Ulm 1846|Ulm; SpVgg Unterhaching|Unterhaching; Stuttgarter Kickers; FC Homburg|FC 08 Homburg|Homburg; 1. FC Saarbrücken|Saarbrücken; Tennis Borussia Berlin|Tennis Borussia|TeBe; Preußen Münster|Münster; SC Fortuna Köln|Fortuna Köln ||
    Tasmania Berlin|SC Tasmania 1900 Berlin|Tasmania; VfB Leipzig; Borussia Neunkirchen|Neunkirchen; Blau-Weiß 90 Berlin|Blau-Weiß Berlin; Wuppertaler SV|Wuppertal; Rot-Weiß Oberhausen|Oberhausen` },

  { kat: "Sport", text: "Nenne einen Formel-1-Weltmeister (Fahrerwertung, alle seit 1950).", a: `
    Michael Schumacher|Schumacher|Schumi; Lewis Hamilton|Hamilton; Sebastian Vettel|Vettel; Max Verstappen|Verstappen; Ayrton Senna|Senna ||
    Fernando Alonso|Alonso; Niki Lauda|Lauda; Alain Prost|Prost; Kimi Räikkönen|Räikkönen|Raikkonen; Nico Rosberg|Rosberg; Jenson Button|Button; Mika Häkkinen|Häkkinen|Hakkinen; Juan Manuel Fangio|Fangio; Jackie Stewart|Stewart; Nelson Piquet|Piquet; Damon Hill; Lando Norris|Norris; Kimi Antonelli|Andrea Kimi Antonelli|Antonelli ||
    Jim Clark|Clark; Jack Brabham|Brabham; Graham Hill; Nigel Mansell|Mansell; James Hunt|Hunt; Emerson Fittipaldi|Fittipaldi; Jacques Villeneuve|Villeneuve; Mario Andretti|Andretti ||
    Mike Hawthorn|Hawthorn; John Surtees|Surtees; Alberto Ascari|Ascari; Jochen Rindt|Rindt; Alan Jones; Keke Rosberg; Jody Scheckter|Scheckter ||
    Giuseppe Farina|Nino Farina|Farina; Phil Hill; Denny Hulme|Hulme` },

  { kat: "Sport", text: "Nenne ein Team der NBA (aktuelle und frühere Teams zählen, auch aus der Vorgängerliga BAA).", a: `
    Los Angeles Lakers|LA Lakers|Lakers; Chicago Bulls|Bulls; Golden State Warriors|Warriors; Boston Celtics|Celtics ||
    Miami Heat|Heat; New York Knicks|Knicks; Brooklyn Nets|Nets; San Antonio Spurs|Spurs; Dallas Mavericks|Mavericks|Mavs; Houston Rockets|Rockets; Phoenix Suns|Suns; Milwaukee Bucks|Bucks; Cleveland Cavaliers|Cavaliers|Cavs; Toronto Raptors|Raptors; Denver Nuggets|Nuggets; Philadelphia 76ers|Philadelphia Sixers|Sixers|76ers; Los Angeles Clippers|LA Clippers|Clippers; Detroit Pistons|Pistons ||
    Atlanta Hawks|Hawks; Charlotte Hornets|Hornets; Orlando Magic|Magic; Washington Wizards|Wizards; Indiana Pacers|Pacers; Oklahoma City Thunder|Thunder; Minnesota Timberwolves|Timberwolves|Wolves; Utah Jazz|Jazz; Sacramento Kings|Kings; Portland Trail Blazers|Trail Blazers|Blazers; Memphis Grizzlies|Grizzlies; New Orleans Pelicans|Pelicans; Seattle SuperSonics|SuperSonics|Seattle Sonics|Sonics ||
    New Jersey Nets; New York Nets; New Orleans Jazz; Philadelphia Warriors; San Francisco Warriors; San Diego Rockets; Rochester Royals; Kansas City-Omaha Kings; Capital Bullets; Chicago Zephyrs; Chicago Packers; Milwaukee Hawks; Tri-Cities Blackhawks; Vancouver Grizzlies; Charlotte Bobcats|Bobcats; Washington Bullets|Bullets; San Diego Clippers; Buffalo Braves; Kansas City Kings; Minneapolis Lakers; Syracuse Nationals; New Orleans Hornets; Baltimore Bullets; Cincinnati Royals; St. Louis Hawks; Fort Wayne Pistons;
    Chicago Stags; Washington Capitols; St. Louis Bombers; Indianapolis Olympians; Anderson Packers; Sheboygan Red Skins; Waterloo Hawks ||
    Providence Steamrollers; Pittsburgh Ironmen; Toronto Huskies; Cleveland Rebels; Detroit Falcons` },
].forEach(q => { q.v = 3; K.EIGENE.push(q); });
