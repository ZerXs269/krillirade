/* =========================================================================
   KRILLMIRADE – Fragen-Version 2 (gilt im Tagesplan ab Tag #4 = 21.12.2026)
   Themenpaket: Mobs, Blöcke & Items
   Deutsche Namen zuerst, englische als Alias (Lohe|Blaze). Format wie in fragen.js.
   ========================================================================= */
window.K = window.K || {};
[
  /* ================= MOBS ================= */
  { kat: "Mobs", text: "Nenne einen Mob, der im Wasser lebt.", a: `
    Tintenfisch|Squid; Delfin|Dolphin; Kabeljau|Cod; Lachs|Salmon; Ertrunkener|Drowned ||
    Axolotl; Schildkröte|Turtle; Tropenfisch|Tropical Fish; Kugelfisch|Pufferfish; Wächter|Guardian ||
    Frosch|Frog; Leuchttintenfisch|Glühtintenfisch|Glow Squid; Großwächter|Ältester Wächter|Elder Guardian ||
    Kaulquappe|Tadpole; Nautilus ||
    Zombienautilus` },

  { kat: "Mobs", text: "Nenne einen untoten Mob.", a: `
    Zombie; Skelett|Skeleton ||
    Ertrunkener|Drowned; Wither-Skelett|Wither Skeleton; Wüstenzombie|Husk; Zombifizierter Piglin|Zombified Piglin|Zombie Pigman|Schweinezombie; Wither; Phantom; Eiswanderer|Stray; Zombiedorfbewohner|Zombie Villager ||
    Sumpfskelett|Morast|Bogged; Zoglin; Skelettpferd|Skeleton Horse; Zombiepferd|Zombie Horse ||
    Vertrockneter|Parched; Zombiedromedar|Zombiekamel|Camel Husk; Zombienautilus; Erfrorener|Frostbite; Hühnerreiter|Chicken Jockey; Skelettreiter|Skeleton Horseman ||
    Riese|Giant; Spinnenreiter|Spider Jockey` },

  { kat: "Mobs", text: "Nenne einen neutralen Mob (greift nur unter bestimmten Umständen an, etwa wenn man ihn provoziert).", a: `
    Enderman; Wolf; Biene|Bee; Eisengolem|Iron Golem; Spinne|Spider ||
    Eisbär|Polar Bear; Panda; Zombifizierter Piglin|Zombified Piglin|Zombie Pigman|Schweinezombie; Lama|Llama; Piglin; Ziege|Goat; Delfin|Dolphin ||
    Höhlenspinne|Cave Spider; Kugelfisch|Pufferfish ||
    Händlerlama|Trader Llama; Nautilus ||
    Zombienautilus` },

  { kat: "Mobs", text: "Nenne einen Mob, den es in mehreren Varianten oder Farben gibt.", a: `
    Katze|Cat; Schaf|Sheep; Pferd|Horse; Papagei|Parrot; Axolotl ||
    Kaninchen|Rabbit; Lama|Llama; Panda; Frosch|Frog; Fuchs|Fox; Wolf; Mooshroom|Pilzkuh; Tropenfisch|Tropical Fish; Dorfbewohner|Villager ||
    Schwein|Pig; Kuh|Cow; Huhn|Chicken ||
    Zombiedorfbewohner|Zombie Villager; Händlerlama|Trader Llama; Kupfergolem|Copper Golem ||
    Shulker` },

  { kat: "Mobs", text: "Nenne einen Mob, der fliegen oder schweben kann.", a: `
    Fledermaus|Bat; Phantom; Ghast; Enderdrache|Ender Dragon ||
    Papagei|Parrot; Biene|Bee; Lohe|Blaze; Wither; Glücklicher Ghast|Happy Ghast ||
    Hilfsgeist|Allay ||
    Plagegeist|Vex ||
    Ghastlein|Ghastling` },

  /* ================= BLÖCKE ================= */
  { kat: "Blöcke", text: "Nenne eine Holzart, aus der es Holzbretter gibt (auch Nether-Hölzer und Bambus).", a: `
    Eiche|Eichenholz|Oak ||
    Birke|Birkenholz|Birch; Fichte|Fichtenholz|Spruce; Tropenholz|Tropenbaum|Dschungel|Dschungelholz|Jungle; Akazie|Akazienholz|Acacia; Schwarzeiche|Schwarzeichenholz|Dark Oak ||
    Mangrove|Mangrovenholz; Kirsche|Kirschholz|Cherry; Bambus|Bamboo ||
    Karmesin|Karmesinholz|Crimson; Wirr|Wirrholz|Warped; Blasseiche|Blasseichenholz|Pale Oak ||
    Pappel|Pappelholz|Poplar` },

  { kat: "Blöcke", text: "Nenne eine Farbe, in der es Wolle gibt.", a: `
    Rot|Red; Blau|Blue; Grün|Green; Schwarz|Black; Weiß|White ||
    Gelb|Yellow; Orange; Rosa|Pink; Violett|Lila|Purple; Grau|Gray|Grey; Braun|Brown ||
    Hellblau|Light Blue; Hellgrün|Lime|Limette|Light Green ||
    Türkis|Cyan; Hellgrau|Light Gray|Silber ||
    Magenta` },

  { kat: "Blöcke", text: "Nenne einen Block, der herunterfällt, wenn darunter nichts ist.", a: `
    Sand; Kies|Gravel ||
    Roter Sand|Red Sand; Trockenbeton|Betonpulver|Concrete Powder; Amboss|Anvil; Drachenei|Dragon Egg ||
    Seltsamer Sand|Verdächtiger Sand|Suspicious Sand; Seltsamer Kies|Verdächtiger Kies|Suspicious Gravel; Spitzer Tropfstein|Tropfstein|Pointed Dripstone; Gerüst|Scaffolding ||
    Angeschlagener Amboss|Chipped Anvil; Beschädigter Amboss|Damaged Anvil; Eiszapfen|Icicle ||
    Schwefelspitze|Sulfur Spike` },

  { kat: "Blöcke", text: "Nenne einen Block, der Schaden verursacht oder gefährlich werden kann.", a: `
    Lava; Feuer|Fire; Kaktus|Cactus; TNT; Magmablock ||
    Lagerfeuer|Campfire; Süßbeerstrauch|Süßbeerenstrauch|Sweet Berry Bush|Süßbeeren; Seelenfeuer|Soul Fire; Seelenlagerfeuer|Soul Campfire; Spitzer Tropfstein|Tropfstein|Pointed Dripstone; Pulverschnee|Powder Snow; Wither-Rose ||
    Seelenanker|Respawn-Anker|Respawn Anchor; Bett|Bed; Lavakessel|Kessel mit Lava|Lava Cauldron; Bienennest|Bee Nest; Bienenstock|Beehive; Eiszapfen|Icicle; Schwefelspitze|Sulfur Spike ||
    Sculk-Kreischer|Sculk-Schreier|Sculk Shrieker; Prüfungs-Spawner|Trial Spawner ||
    Spawner|Monsterspawner` },

  { kat: "Blöcke", text: "Nenne einen Block, für den man mindestens eine Eisenspitzhacke (oder eine bessere) braucht, damit er etwas fallen lässt.", a: `
    Diamanterz|Diamond Ore; Golderz|Gold Ore; Obsidian ||
    Smaragderz|Emerald Ore; Redstone-Erz|Redstone Ore; Goldblock|Block of Gold; Diamantblock|Block of Diamond|Diamond Block; Smaragdblock|Block of Emerald|Emerald Block; Antiker Schrott|Ancient Debris ||
    Weinender Obsidian|Crying Obsidian; Netheritblock|Block of Netherite|Netherite Block; Seelenanker|Respawn-Anker|Respawn Anchor; Rohgoldblock|Block of Raw Gold; Tiefenschiefer-Diamanterz|Deepslate Diamond Ore; Tiefenschiefer-Golderz|Deepslate Gold Ore ||
    Tiefenschiefer-Smaragderz|Deepslate Emerald Ore ||
    Tiefenschiefer-Redstone-Erz|Deepslate Redstone Ore` },

  { kat: "Blöcke", text: "Nenne einen Block, den man am schnellsten mit der Hacke abbaut.", a: `
    Laub|Blätter|Leaves; Strohballen|Heuballen|Hay Bale ||
    Netherwarzenblock|Nether Wart Block; Wirrwarzenblock|Warped Wart Block; Schwamm|Sponge; Sculk; Pilzlicht|Glutpilz|Shroomlight; Moosblock|Moos|Moss Block; Eichenlaub|Eichenblätter|Oak Leaves ||
    Nasser Schwamm|Wet Sponge; Getrockneter Seetangblock|Trockener Tangblock|Dried Kelp Block|Seetangblock; Zielblock|Target Block; Sculk-Sensor; Sculk-Katalysator|Sculk Catalyst; Sculk-Kreischer|Sculk-Schreier|Sculk Shrieker; Sculk-Ader|Sculk Vein; Moosteppich|Moss Carpet; Fichtennadeln|Fichtenblätter|Spruce Leaves; Birkenlaub|Birkenblätter|Birch Leaves; Tropenbaumlaub|Dschungellaub|Dschungelblätter|Jungle Leaves; Akazienlaub|Akazienblätter|Acacia Leaves; Schwarzeichenlaub|Schwarzeichenblätter|Dark Oak Leaves; Azaleenlaub|Azaleenblätter|Azalea Leaves; Kirschlaub|Kirschblätter|Cherry Leaves; Mangrovenlaub|Mangrovenblätter|Mangrove Leaves ||
    Kalibrierter Sculk-Sensor|Calibrated Sculk Sensor; Blühendes Azaleenlaub|Flowering Azalea Leaves; Blasseichenlaub|Pale Oak Leaves; Blassmoosblock|Blasser Moosblock|Pale Moss Block; Blassmoosteppich|Pale Moss Carpet ||
    Strohbett|Straw Bed; Pappellaub|Poplar Leaves` },

  { kat: "Blöcke", text: "Nenne einen Block, den es auch als Treppe gibt.", a: `
    Holzbretter|Planks|Bretter|Holz|Holztreppe; Bruchstein|Cobblestone|Bruchsteintreppe; Stein|Stone|Steintreppe; Steinziegel|Stone Bricks|Steinziegeltreppe; Ziegelsteine|Ziegel|Bricks|Ziegeltreppe|Ziegelsteintreppe ||
    Sandstein|Sandstone|Sandsteintreppe; Quarzblock|Quarz|Quartz Block|Quarztreppe; Granit|Granite|Granittreppe; Diorit|Diorite|Diorittreppe; Andesit|Andesite|Andesittreppe; Netherziegel|Nether Bricks|Netherziegeltreppe; Prismarin|Prismarine|Prismarintreppe; Purpurblock|Purpur|Purpurtreppe; Eichenholzbretter|Eichenbretter|Oak Planks|Eichenholztreppe; Fichtenholzbretter|Fichtenbretter|Spruce Planks|Fichtenholztreppe; Birkenholzbretter|Birkenbretter|Birch Planks|Birkenholztreppe; Roter Sandstein|Red Sandstone|Rote Sandsteintreppe; Wolle|Wool|Wolltreppe|Weiße Wolltreppe|Hellgraue Wolltreppe|Graue Wolltreppe|Schwarze Wolltreppe|Braune Wolltreppe|Rote Wolltreppe|Orange Wolltreppe|Gelbe Wolltreppe|Hellgrüne Wolltreppe|Grüne Wolltreppe|Türkise Wolltreppe|Hellblaue Wolltreppe|Blaue Wolltreppe|Violette Wolltreppe|Magenta Wolltreppe|Rosa Wolltreppe; Beton|Concrete|Betontreppe|Weiße Betontreppe|Hellgraue Betontreppe|Graue Betontreppe|Schwarze Betontreppe|Braune Betontreppe|Rote Betontreppe|Orange Betontreppe|Gelbe Betontreppe|Hellgrüne Betontreppe|Grüne Betontreppe|Türkise Betontreppe|Hellblaue Betontreppe|Blaue Betontreppe|Violette Betontreppe|Magenta Betontreppe|Rosa Betontreppe ||
    Bemooster Bruchstein|Moosiger Bruchstein|Mossy Cobblestone|Bemooste Bruchsteintreppe; Bemooste Steinziegel|Moosige Steinziegel|Mossy Stone Bricks|Bemooste Steinziegeltreppe; Polierter Granit|Polished Granite|Polierte Granittreppe; Polierter Diorit|Polished Diorite|Polierte Diorittreppe; Polierter Andesit|Polished Andesite|Polierte Andesittreppe; Glatter Sandstein|Smooth Sandstone|Glatte Sandsteintreppe; Glatter Quarzblock|Smooth Quartz|Glatte Quarztreppe; Rote Netherziegel|Red Nether Bricks|Rote Netherziegeltreppe; Endsteinziegel|End Stone Bricks|Endsteinziegeltreppe; Prismarinziegel|Prismarine Bricks|Prismarinziegeltreppe; Dunkler Prismarin|Dark Prismarine|Dunkle Prismarintreppe; Schwarzstein|Blackstone|Schwarzsteintreppe; Tropenholzbretter|Dschungelbretter|Jungle Planks|Tropenholztreppe; Akazienholzbretter|Akazienbretter|Acacia Planks|Akazienholztreppe; Schwarzeichenholzbretter|Schwarzeichenbretter|Dark Oak Planks|Schwarzeichenholztreppe; Mangrovenholzbretter|Mangrovenbretter|Mangrove Planks|Mangrovenholztreppe; Kirschholzbretter|Kirschbretter|Cherry Planks|Kirschholztreppe; Bambusbretter|Bamboo Planks|Bambustreppe; Bambusmosaik|Bamboo Mosaic|Bambusmosaiktreppe; Karmesinbretter|Crimson Planks|Karmesintreppe; Wirrbretter|Warped Planks|Wirrtreppe; Schlammziegel|Mud Bricks|Schlammziegeltreppe ||
    Polierter Schwarzstein|Polished Blackstone|Polierte Schwarzsteintreppe; Polierte Schwarzsteinziegel|Polished Blackstone Bricks|Polierte Schwarzsteinziegeltreppe; Bruchtiefenschiefer|Cobbled Deepslate|Bruchtiefenschiefertreppe; Polierter Tiefenschiefer|Polished Deepslate|Polierte Tiefenschiefertreppe; Tiefenschieferziegel|Deepslate Bricks|Tiefenschieferziegeltreppe; Tiefenschieferfliesen|Deepslate Tiles|Tiefenschieferfliesentreppe; Tuffstein|Tuff|Tuffsteintreppe; Polierter Tuffstein|Polierter Tuff|Polished Tuff|Polierte Tuffsteintreppe; Tuffsteinziegel|Tuffziegel|Tuff Bricks|Tuffsteinziegeltreppe; Glatter roter Sandstein|Smooth Red Sandstone|Glatte rote Sandsteintreppe; Blasseichenholzbretter|Blasseichenbretter|Pale Oak Planks|Blasseichenholztreppe; Geschnittener Kupferblock|Geschnittenes Kupfer|Cut Copper|Geschnittene Kupfertreppe|Gewachste geschnittene Kupfertreppe|Angelaufene geschnittene Kupfertreppe|Gewachste angelaufene geschnittene Kupfertreppe|Verwitterte geschnittene Kupfertreppe|Gewachste verwitterte geschnittene Kupfertreppe|Oxidierte geschnittene Kupfertreppe|Gewachste oxidierte geschnittene Kupfertreppe; Harzziegel|Resin Bricks|Harzziegeltreppe; Kalzit|Calcite|Kalzittreppe; Polierter Kalzit|Polished Calcite|Polierte Kalzittreppe; Polierte Kalzitziegel|Polished Calcite Bricks|Polierte Kalzitziegeltreppe; Packeisziegel|Packed Ice Bricks|Packeisziegeltreppe; Schneeziegel|Snow Bricks|Schneeziegeltreppe ||
    Pappelholzbretter|Pappelbretter|Poplar Planks|Pappelholztreppe; Zinnober|Cinnabar|Zinnobertreppe; Polierter Zinnober|Polished Cinnabar|Polierte Zinnobertreppe; Zinnoberziegel|Cinnabar Bricks|Zinnoberziegeltreppe; Schwefel|Sulfur|Schwefeltreppe; Polierter Schwefel|Polished Sulfur|Polierte Schwefeltreppe; Schwefelziegel|Sulfur Bricks|Schwefelziegeltreppe` },

  { kat: "Blöcke", text: "Nenne einen Block, der die Bewegung des Spielers verändert (bremst, beschleunigt oder lässt ihn hüpfen).", a: `
    Eis|Ice; Spinnennetz|Cobweb; Schleimblock|Slime Block; Honigblock|Honey Block ||
    Seelensand|Soul Sand; Packeis|Packed Ice; Blaueis|Blaues Eis|Blue Ice; Wasser|Water ||
    Lava; Bett|Bed; Pulverschnee|Powder Snow ||
    Süßbeerstrauch|Süßbeerenstrauch|Sweet Berry Bush ||
    Blasensäule|Bubble Column` },

  { kat: "Blöcke", text: "Nenne einen Block, der aus Kupfer besteht oder Kupfer enthält.", a: `
    Kupferblock|Kupfer|Copper Block|Block of Copper; Kupfererz|Copper Ore ||
    Rohkupferblock|Block of Raw Copper; Geschnittener Kupferblock|Geschnittenes Kupfer|Cut Copper; Blitzableiter|Lightning Rod; Kupfertür|Copper Door; Kupferfalltür|Copper Trapdoor; Kupferleuchte|Kupferbirne|Kupferlampe|Copper Bulb; Kupferfackel|Copper Torch; Kupferlaterne|Copper Lantern; Kupfertruhe|Copper Chest ||
    Gemeißelter Kupferblock|Gemeißeltes Kupfer|Chiseled Copper; Kupferrost|Copper Grate; Kupfergitter|Copper Bars; Kupferkette|Copper Chain; Geschnittene Kupfertreppe|Cut Copper Stairs; Geschnittene Kupferstufe|Cut Copper Slab; Tiefenschiefer-Kupfererz|Deepslate Copper Ore; Oxidierter Kupferblock|Oxidiertes Kupfer|Oxidized Copper; Verwitterter Kupferblock|Verwittertes Kupfer|Weathered Copper; Angelaufener Kupferblock|Angelaufenes Kupfer|Exposed Copper ||
    Gewachster Kupferblock|Gewachstes Kupfer|Waxed Copper ||
    Kupfergolemstatue|Kupferstatue|Kupfergolem|Copper Golem Statue` },

  /* ================= ITEMS ================= */
  { kat: "Items", text: "Nenne eine Schallplatte (Music Disc).", a: `
    Pigstep; Cat|Schallplatte Cat|Music Disc Cat; Schallplatte 13|Music Disc 13|Disc 13|13; Blocks ||
    Otherside; Relic|Relikt; Chirp; Far|Schallplatte Far|Music Disc Far; Mall|Schallplatte Mall|Music Disc Mall; Wait; Ward; Stal; Strad; Mellohi; Schallplatte 11|Music Disc 11|Disc 11|11 ||
    Schallplatte 5|Music Disc 5|Disc 5|5; Creator; Precipice; Lava Chicken|Schallplatte Lava Chicken|Music Disc Lava Chicken ||
    Creator Spieluhr|Creator Music Box|Schallplatte Creator Spieluhr|Music Disc Creator Music Box; Tears; Bounce ||
    Flurry` },

  { kat: "Items", text: "Nenne ein Rüstungsteil (bei Spielerrüstung mit Material, zum Beispiel Diamanthelm).", a: `
    Diamanthelm|Diamond Helmet; Diamantharnisch|Diamantbrustplatte|Diamantbrustpanzer|Diamantrüstung|Diamond Chestplate; Eisenhelm|Iron Helmet; Netherithelm|Netherite Helmet; Diamantstiefel|Diamond Boots ||
    Diamantbeinschutz|Diamanthose|Diamond Leggings; Eisenharnisch|Eisenbrustplatte|Eisenbrustpanzer|Eisenrüstung|Iron Chestplate; Eisenbeinschutz|Eisenhose|Iron Leggings; Eisenstiefel|Iron Boots; Netheritharnisch|Netheritbrustplatte|Netheritrüstung|Netherite Chestplate|Netheritbrustpanzer; Netheritbeinschutz|Netherithose|Netherite Leggings; Netheritstiefel|Netherite Boots; Lederstiefel|Leather Boots; Lederkappe|Lederhelm|Leather Cap|Leather Helmet; Elytren|Elytra ||
    Goldhelm|Golden Helmet; Goldharnisch|Goldbrustplatte|Goldrüstung|Golden Chestplate|Goldbrustpanzer; Goldbeinschutz|Goldhose|Golden Leggings; Goldstiefel|Golden Boots; Kettenhaube|Kettenhelm|Chainmail Helmet|Chain Helmet; Kettenhemd|Kettenbrustplatte|Kettenrüstung|Chainmail Chestplate|Chain Chestplate|Kettenharnisch|Kettenbrustpanzer|Kettenpanzer; Kettenhose|Chainmail Leggings|Kettenbeinschutz|Chainmail Pants; Kettenstiefel|Chainmail Boots|Chain Boots; Lederjacke|Lederbrustplatte|Lederrüstung|Leather Tunic|Leather Chestplate|Lederharnisch|Lederbrustpanzer; Lederhose|Leather Pants|Lederbeinschutz|Leather Leggings; Schildkrötenpanzer|Schildkrötenhelm|Turtle Shell|Turtle Helmet ||
    Kupferhelm|Copper Helmet; Kupferharnisch|Kupferbrustplatte|Kupferrüstung|Copper Chestplate|Kupferbrustpanzer; Kupferbeinschutz|Kupferhose|Copper Leggings; Kupferstiefel|Copper Boots; Wolfspanzer|Wolfsrüstung|Wolf Armor|Hunderüstung|Hundepanzer|Wolfsharnisch; Lederner Rossharnisch|Lederpferderüstung|Leather Horse Armor; Eiserner Rossharnisch|Eisenpferderüstung|Iron Horse Armor; Goldener Rossharnisch|Goldpferderüstung|Golden Horse Armor; Diamantener Rossharnisch|Diamantpferderüstung|Diamond Horse Armor; Rossharnisch|Pferderüstung|Pferdepanzer|Pferdeharnisch|Horse Armor ||
    Netheritener Rossharnisch|Netheritpferderüstung|Netherite Horse Armor; Kupferner Rossharnisch|Kupferpferderüstung|Copper Horse Armor; Nautiluspanzer|Nautilusrüstung|Nautilus Armor|Copper Nautilus Armor|Iron Nautilus Armor|Golden Nautilus Armor|Diamond Nautilus Armor|Netherite Nautilus Armor|Kupferner Nautiluspanzer|Eiserner Nautiluspanzer|Goldener Nautiluspanzer|Diamantener Nautiluspanzer|Netheritener Nautiluspanzer` },

  { kat: "Items", text: "Nenne etwas, aus dem man Farbstoff herstellen kann.", a: `
    Knochenmehl|Bone Meal; Lapislazuli|Lapis; Kakaobohnen|Cocoa Beans|Kakao; Tintenbeutel|Ink Sac|Tintensack ||
    Rote Bete|Beetroot; Löwenzahn|Dandelion; Mohn|Poppy; Rosenstrauch|Rose Bush|Rose; Sonnenblume|Sunflower; Kaktus|Cactus; Pfingstrose|Peony; Flieder|Lilac; Zierlauch|Allium; Kornblume|Cornflower; Blaue Orchidee|Blauorchidee|Orchidee|Blue Orchid; Blume|Blumen|Flower ||
    Porzellansternchen|Azure Bluet; Margerite|Wiesenmargerite|Oxeye Daisy; Maiglöckchen|Lily of the Valley; Rote Tulpe|Tulpe|Red Tulip; Orange Tulpe|Orange Tulip; Weiße Tulpe|White Tulip; Rosa Tulpe|Pink Tulip; Wither-Rose; Meeresgurke|Seegurke|Sea Pickle; Farbstoff|Farbstoffe|Anderer Farbstoff|Farbstoffe mischen|Dye ||
    Fackellilie|Torchflower; Rosa Blütenblätter|Pink Petals|Blütenblätter; Kannenpflanze|Krugpflanze|Pitcher Plant; Wildblumen|Wildflowers; Kaktusblüte|Cactus Flower; Roter Farbstoff|Red Dye; Weißer Farbstoff|White Dye; Blauer Farbstoff|Blue Dye; Gelber Farbstoff|Yellow Dye; Grüner Farbstoff|Green Dye; Schwarzer Farbstoff|Black Dye; Grauer Farbstoff|Gray Dye; Violetter Farbstoff|Lila Farbstoff|Purple Dye; Rosa Farbstoff|Pink Dye ||
    Geschlossene Augenblüte|Closed Eyeblossom; Geöffnete Augenblüte|Offene Augenblüte|Open Eyeblossom|Augenblüte|Eyeblossom; Goldener Löwenzahn|Golden Dandelion` },

  { kat: "Items", text: "Nenne eine Zutat zum Brauen von Tränken.", a: `
    Netherwarze|Nether Wart; Lohenstaub|Lohenpulver|Blaze Powder; Redstone-Staub|Redstone|Redstone Dust; Leuchtsteinstaub|Glowstonestaub|Glowstone Dust; Schwarzpulver|Schießpulver|Gunpowder; Zucker|Sugar ||
    Spinnenauge|Spider Eye; Fermentiertes Spinnenauge|Fermented Spider Eye; Ghast-Träne|Ghast Tear; Magmacreme|Magma Cream; Goldene Karotte|Golden Carrot; Glitzernde Melonenscheibe|Glistering Melon Slice; Hasenpfote|Hasenfuß|Rabbit's Foot|Kaninchenpfote; Kugelfisch|Pufferfish ||
    Phantomhaut|Phantommembran|Phantom Membrane; Drachenatem|Dragon's Breath; Schildkrötenpanzer|Turtle Shell ||
    Schleimblock|Slime Block; Spinnennetz|Cobweb|Spinnweben|Spinnenweben; Böenrute|Brisenrute|Breeze Rod ||
    Stein|Stone; Eiskugel|Ice Ball|Eisball` },

  { kat: "Items", text: "Nenne ein Item, das man werfen oder abschießen kann.", a: `
    Schneeball|Snowball; Pfeil|Arrow; Enderperle|Ender Pearl; Ei|Egg|Hühnerei; Wurftrank|Splash Potion|Werfbarer Trank|Wurfbarer Trank ||
    Dreizack|Trident; Erfahrungsfläschchen|Flasche mit Erfahrung|Fläschchen mit Erfahrung|Bottle o' Enchanting|Erfahrungsflasche|XP-Flasche|Experience Bottle; Windkugel|Windladung|Wind Charge; Spektralpfeil|Spectral Arrow ||
    Feuerwerksrakete|Firework Rocket|Rakete|Feuerwerkskörper; Verweiltrank|Lingering Potion; Getränkter Pfeil|Pfeil mit Effekt|Tipped Arrow ||
    Enderauge|Eye of Ender|Auge des Enders; Eiskugel|Ice Ball|Eisball; Feuerkugel|Fire Charge|Feuerball|Feuerladung ||
    Blaues Ei|Blue Egg; Braunes Ei|Brown Egg; Eisbombe|Ice Bomb` },

  { kat: "Items", text: "Nenne etwas, das man mit Eisenbarren herstellen kann.", a: `
    Eisenschwert|Iron Sword; Eisenspitzhacke|Iron Pickaxe; Eimer|Bucket; Eisenharnisch|Eisenbrustplatte|Iron Chestplate|Eisenrüstung|Eisenbrustpanzer; Eisenblock|Iron Block|Block of Iron ||
    Eisenaxt|Iron Axe; Eisenschaufel|Iron Shovel; Eisenhacke|Iron Hoe; Eisenhelm|Iron Helmet; Eisenbeinschutz|Eisenhose|Iron Leggings; Eisenstiefel|Iron Boots|Eisenschuhe; Schere|Shears; Kompass|Compass; Trichter|Hopper; Amboss|Anvil; Kessel|Cauldron; Schiene|Schienen|Rail; Eisentür|Iron Door; Eisengitter|Iron Bars|Eisenstangen|Gitter|Gitterstäbe; Schild|Shield; Lore|Minecart; Kolben|Piston ||
    Eisenfalltür|Iron Trapdoor; Feuerzeug|Flint and Steel; Armbrust|Crossbow; Haken|Stolperdrahthaken|Tripwire Hook; Steinsäge|Stonecutter|Steinschneider; Schmiedetisch|Smithing Table; Schmelzofen|Hochofen|Blast Furnace; Aktivierungsschiene|Activator Rail; Sensorschiene|Detector Rail; Eisenkette|Kette|Iron Chain; Sattel|Saddle; Eisenspeer|Iron Spear|Speer ||
    Eisenklumpen|Iron Nugget|Eisennugget|Eisennuggets; Grobwägeplatte|Heavy Weighted Pressure Plate|Eisendruckplatte|Eiserne Druckplatte|Eisenwägeplatte|Schwere Druckplatte|Schwere Wägeplatte ||
    Leitstein|Lodestone|Magnetstein; Werker|Crafter|Autocrafter` },

  { kat: "Items", text: "Nenne etwas, mit dem man ein Tier füttern, zähmen oder züchten kann.", a: `
    Weizen|Wheat; Karotte|Carrot; Knochen|Bone; Weizenkörner|Samen|Weizensamen|Wheat Seeds|Körner; Apfel|Apple ||
    Kartoffel|Potato; Goldene Karotte|Golden Carrot; Goldener Apfel|Golden Apple; Rohes Rindfleisch|Raw Beef|Rindfleisch|Fleisch; Roher Kabeljau|Raw Cod|Fisch|Kabeljau; Roher Lachs|Raw Salmon|Lachs; Zucker|Sugar; Strohballen|Heuballen|Hay Bale|Heu; Blume|Blumen|Flower|Mohn|Poppy|Tulpe|Tulip|Sonnenblume|Sunflower|Kornblume|Cornflower|Blaue Orchidee|Blue Orchid|Zierlauch|Allium|Margerite|Maiglöckchen|Flieder|Rosenstrauch|Pfingstrose|Porzellansternchen; Löwenzahn|Dandelion; Rote Bete|Beetroot ||
    Süßbeeren|Sweet Berries|Beeren; Bambus|Bamboo; Seegras|Seagrass; Kaktus|Cactus; Schleimball|Slimeball; Wirrpilz|Warped Fungus; Kürbiskerne|Pumpkin Seeds; Melonenkerne|Melon Seeds; Rote-Bete-Samen|Beetroot Seeds; Rohes Schweinefleisch|Raw Porkchop|Schweinefleisch; Rohes Hühnchen|Raw Chicken|Hühnchen|Hähnchen|Hühnerfleisch; Rohes Hammelfleisch|Raw Mutton|Hammelfleisch|Hammel; Steak|Gebratenes Rindfleisch|Cooked Beef; Verrottetes Fleisch|Faules Fleisch|Rotten Flesh; Verzauberter goldener Apfel|Notch-Apfel|Enchanted Golden Apple ||
    Leuchtbeeren|Glühbeeren|Glow Berries; Spinnenauge|Spider Eye; Tropenfischeimer|Eimer mit Tropenfisch|Bucket of Tropical Fish; Rohes Kaninchen|Raw Rabbit|Kaninchen|Kaninchenfleisch; Fackelliliensamen|Torchflower Seeds; Karmesinpilz|Crimson Fungus; Schneeball|Snowball; Kugelfisch|Pufferfish; Kaninchenragout|Rabbit Stew; Gebratenes Hühnchen|Gebratenes Hähnchen|Cooked Chicken; Gebratenes Schweinefleisch|Cooked Porkchop; Gebratenes Hammelfleisch|Cooked Mutton; Gebratenes Kaninchen|Cooked Rabbit; Gebratener Kabeljau|Gebratener Fisch|Cooked Cod; Gebratener Lachs|Cooked Salmon; Tropenfisch|Clownfisch|Tropical Fish; Goldener Löwenzahn|Golden Dandelion; Wildblumen|Wildflowers; Rosa Blütenblätter|Blütenblätter|Pink Petals; Kaktusblüte|Cactus Flower; Sporenblüte|Spore Blossom; Blühende Azalee|Flowering Azalea; Blühendes Azaleenlaub|Flowering Azalea Leaves; Kirschlaub|Kirschblätter|Cherry Leaves; Mangroven-Keimling|Mangroven-Setzling|Mangrove Propagule; Chorusblüte|Chorusblume|Chorus Flower ||
    Kannenpflanzenkapsel|Krugpflanzenkapsel|Pitcher Pod; Hasenpfote|Rabbit's Foot|Hasenfuß|Kaninchenpfote; Roter Pilz|Red Mushroom; Kugelfischeimer|Eimer mit Kugelfisch|Bucket of Pufferfish; Kabeljaueimer|Eimer mit Kabeljau|Bucket of Cod; Lachseimer|Eimer mit Lachs|Bucket of Salmon; Keks|Cookie` },

  { kat: "Items", text: "Nenne etwas, das man im Ofen schmelzen oder garen kann.", a: `
    Eisenerz|Iron Ore; Sand; Bruchstein|Cobblestone; Rohes Rindfleisch|Raw Beef|Rindfleisch|Fleisch|Rohes Fleisch; Rohes Schweinefleisch|Raw Porkchop|Schweinefleisch; Roheisen|Raw Iron ||
    Golderz|Gold Ore; Kupfererz|Copper Ore; Diamanterz|Diamond Ore; Kohleerz|Coal Ore|Steinkohle; Redstone-Erz|Redstone Ore; Lapislazulierz|Lapis Lazuli Ore; Smaragderz|Emerald Ore; Rohgold|Raw Gold; Rohkupfer|Raw Copper; Kartoffel|Potato; Kaktus|Cactus; Baumstamm|Stamm|Holz|Log|Eichenstamm|Eichenholz|Birkenstamm|Fichtenstamm|Entrindeter Stamm|Wood|Tropenbaumstamm|Akazienstamm|Schwarzeichenstamm|Mangrovenstamm|Kirschstamm|Blasseichenstamm|Pappelstamm; Tonklumpen|Tonball|Clay Ball; Rohes Hühnchen|Raw Chicken|Hühnchen|Hähnchen; Rohes Hammelfleisch|Raw Mutton|Hammelfleisch; Rohes Kaninchen|Raw Rabbit; Roher Kabeljau|Raw Cod|Kabeljau|Fisch|Roher Fisch; Roher Lachs|Raw Salmon|Lachs ||
    Netherrack|Netherstein; Seetang|Kelp; Meeresgurke|Seegurke|Sea Pickle; Chorusfrucht|Chorus Fruit; Nasser Schwamm|Wet Sponge|Schwamm; Ton|Tonblock|Clay|Lehm; Gefärbte Keramik|Gefärbte Terrakotta|Keramik|Terrakotta|Terracotta|Weiße Keramik|Hellgraue Keramik|Graue Keramik|Schwarze Keramik|Braune Keramik|Rote Keramik|Orange Keramik|Gelbe Keramik|Hellgrüne Keramik|Grüne Keramik|Türkise Keramik|Hellblaue Keramik|Blaue Keramik|Violette Keramik|Magenta Keramik|Rosa Keramik; Netherquarzerz|Nether Quartz Ore|Quarzerz; Nethergolderz|Nether Gold Ore; Antiker Schrott|Ancient Debris|Antiker Schutt|Schrott; Quarzblock|Quartz Block; Sandstein|Sandstone; Roter Sandstein|Red Sandstone; Roter Sand|Red Sand; Stein|Stone; Steinziegel|Stone Bricks; Netherziegel|Nether Bricks; Bruchtiefenschiefer|Cobbled Deepslate; Eisenschwert|Iron Sword; Eisenhelm|Iron Helmet; Eisenspitzhacke|Iron Pickaxe; Goldschwert|Golden Sword; Eisenaxt|Iron Axe; Eisenschaufel|Iron Shovel; Eisenhacke|Iron Hoe; Eisenharnisch|Eisenbrustplatte|Eisenbrustpanzer|Eisenrüstung|Iron Chestplate; Eisenbeinschutz|Eisenhose|Iron Leggings; Eisenstiefel|Iron Boots ||
    Tiefenschieferziegel|Deepslate Bricks; Tiefenschieferfliesen|Deepslate Tiles; Polierte Schwarzsteinziegel|Polished Blackstone Bricks|Schwarzsteinziegel; Kettenhemd|Chainmail Chestplate; Kettenhaube|Kettenhelm|Chainmail Helmet; Goldhelm|Golden Helmet; Kupferschwert|Copper Sword; Kupferspitzhacke|Copper Pickaxe; Harzklumpen|Resin Clump; Tiefenschiefer-Eisenerz|Deepslate Iron Ore; Eisenspeer|Iron Spear; Eiserner Rossharnisch|Eisenpferderüstung|Iron Horse Armor; Kettenhose|Kettenbeinschutz|Chainmail Leggings; Kettenstiefel|Chainmail Boots; Goldspitzhacke|Golden Pickaxe; Goldaxt|Golden Axe; Goldschaufel|Golden Shovel; Goldhacke|Golden Hoe; Goldspeer|Golden Spear; Goldharnisch|Goldbrustplatte|Goldbrustpanzer|Goldrüstung|Golden Chestplate; Goldbeinschutz|Goldhose|Golden Leggings; Goldstiefel|Golden Boots; Goldener Rossharnisch|Goldpferderüstung|Golden Horse Armor; Kupferaxt|Copper Axe; Kupferschaufel|Copper Shovel; Kupferhacke|Copper Hoe; Kupferspeer|Copper Spear; Kupferhelm|Copper Helmet; Kupferharnisch|Kupferbrustplatte|Kupferbrustpanzer|Kupferrüstung|Copper Chestplate; Kupferbeinschutz|Kupferhose|Copper Leggings; Kupferstiefel|Copper Boots; Kupferner Rossharnisch|Kupferpferderüstung|Copper Horse Armor; Tiefenschiefer-Golderz|Deepslate Gold Ore; Tiefenschiefer-Kupfererz|Deepslate Copper Ore; Tiefenschiefer-Diamanterz|Deepslate Diamond Ore; Tiefenschiefer-Steinkohle|Tiefenschiefer-Kohleerz|Deepslate Coal Ore; Tiefenschiefer-Redstone-Erz|Deepslate Redstone Ore; Tiefenschiefer-Lapislazulierz|Tiefenschiefer-Lapiserz|Deepslate Lapis Lazuli Ore; Tiefenschiefer-Smaragderz|Deepslate Emerald Ore ||
    Basalt; Laub|Blätter|Leaves; Eiserner Nautiluspanzer|Iron Nautilus Armor; Goldener Nautiluspanzer|Golden Nautilus Armor; Kupferner Nautiluspanzer|Copper Nautilus Armor` },

  { kat: "Items", text: "Nenne einen Barren oder Rohstoff, den man aus Erzen gewinnt.", a: `
    Diamant|Diamond; Eisenbarren|Iron Ingot|Eisen|Iron; Goldbarren|Gold Ingot|Gold; Kohle|Coal; Smaragd|Emerald ||
    Redstone-Staub|Redstone|Redstone Dust; Lapislazuli|Lapis; Kupferbarren|Copper Ingot|Kupfer|Copper; Netheritbarren|Netherite Ingot|Netherit|Netherite ||
    Netherquarz|Nether Quartz|Quarz|Quartz; Roheisen|Raw Iron; Rohgold|Raw Gold; Rohkupfer|Raw Copper ||
    Netheritplatten|Netheritschrott|Netherite Scrap ||
    Goldklumpen|Gold Nugget` },

  { kat: "Items", text: "Nenne etwas, das es in allen 16 Farben gibt.", a: `
    Wolle|Wool; Beton|Concrete; Glas|Gefärbtes Glas|Stained Glass; Bett|Bed ||
    Teppich|Carpet; Keramik|Terrakotta|Terracotta|Weiße Keramik|Hellgraue Keramik|Graue Keramik|Schwarze Keramik|Braune Keramik|Rote Keramik|Orange Keramik|Gelbe Keramik|Hellgrüne Keramik|Grüne Keramik|Türkise Keramik|Hellblaue Keramik|Blaue Keramik|Violette Keramik|Magenta Keramik|Rosa Keramik; Banner; Trockenbeton|Betonpulver|Concrete Powder; Farbstoff|Dye|Weißer Farbstoff|Hellgrauer Farbstoff|Grauer Farbstoff|Schwarzer Farbstoff|Brauner Farbstoff|Roter Farbstoff|Oranger Farbstoff|Gelber Farbstoff|Hellgrüner Farbstoff|Grüner Farbstoff|Türkiser Farbstoff|Hellblauer Farbstoff|Blauer Farbstoff|Violetter Farbstoff|Magenta Farbstoff|Rosa Farbstoff; Schaf|Sheep ||
    Glasscheibe|Glass Pane; Shulker-Kiste|Shulker Box; Kerze|Candle; Glasierte Keramik|Glasierte Terrakotta|Glazed Terracotta; Bündel|Bundle ||
    Wolltreppe|Wool Stairs; Wollstufe|Wool Slab; Betontreppe|Concrete Stairs; Betonstufe|Concrete Slab; Kissen|Cushion; Geschirr|Harness; Shulker ||
    Halsband|Collar; Feuerwerksstern|Firework Star` },

].forEach(q => { q.v = 2; K.MINE_FRAGEN.push(q); });
