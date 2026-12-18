/* =========================================================================
   KRILLMIRADE – Fragen der Minecraft-Welt (Fragen-Version 1)
   Deutsche Namen zuerst, englische als Alias (Lohe|Blaze). Format wie in fragen.js.
   Neue Fragen hinten anhängen und mit v: 2 markieren + Plan-Eintrag in engine.js.
   ========================================================================= */
window.K = window.K || {};
K.MINE_FRAGEN = [
  /* ================= MOBS & BLÖCKE ================= */
  { kat: "Mobs", text: "Nenne einen feindlichen Mob.", a: `
    Zombie; Skelett|Skeleton; Creeper; Spinne|Spider ||
    Enderman; Hexe|Witch; Lohe|Blaze; Ghast; Schleim|Slime; Phantom; Wither; Enderdrache|Ender Dragon; Wärter|Warden; Plünderer|Pillager ||
    Ertrunkener|Drowned; Wüstenzombie|Husk; Eiswanderer|Stray; Wither-Skelett|Wither Skeleton; Magmawürfel|Lavaschleim|Magma Cube; Höhlenspinne|Cave Spider; Silberfischchen|Silverfish; Endermite; Wächter|Guardian; Großwächter|Ältester Wächter|Elder Guardian; Shulker; Verwüster|Ravager; Magier|Evoker; Diener|Vindicator; Plagegeist|Vex; Piglin-Barbar|Piglin-Brutalo|Piglin Brute; Zoglin; Hoglin ||
    Illusionist|Illusioner; Zombifizierter Piglin|Zombified Piglin|Zombie Pigman|Schweinezombie; Zombiedorfbewohner|Zombie Villager; Sumpfskelett|Morast|Bogged; Böe|Windböe|Breeze|Brise; Knarz|Knarrer|Creaking|Knarzer; Piglin ||
    Vertrockneter|Parched; Zombiedromedar|Camel Husk; Zombienautilus|Zombie Nautilus; Erfrorener|Frostbite; Killer-Kaninchen|Killerhase|Killer Bunny; Spinnenreiter|Spider Jockey; Hühnerreiter|Chicken Jockey; Riese|Giant` },

  { kat: "Mobs", text: "Nenne einen friedlichen Mob.", a: `
    Schwein|Pig; Kuh|Cow; Schaf|Sheep; Huhn|Chicken; Pferd|Horse ||
    Dorfbewohner|Villager; Katze|Cat; Kaninchen|Rabbit; Esel|Donkey; Papagei|Parrot; Fledermaus|Bat; Axolotl; Lama|Llama; Mooshroom|Pilzkuh; Fuchs|Fox ||
    Maultier|Mule; Ozelot|Ocelot; Frosch|Frog; Schildkröte|Turtle; Dromedar|Kamel|Camel; Tintenfisch|Squid; Kabeljau|Cod; Lachs|Salmon; Tropenfisch|Tropical Fish; Schnüffler|Sniffer; Kugelfisch|Pufferfish; Fahrender Händler|Wandering Trader; Schneegolem|Snow Golem; Leuchttintenfisch|Glühtintenfisch|Glow Squid; Hilfsgeist|Allay; Schreiter|Strider ||
    Kaulquappe|Tadpole; Gürteltier|Armadillo; Glücklicher Ghast|Happy Ghast; Kupfergolem|Copper Golem; Nautilus ||
    Schwefelwürfel|Sulfur Cube; Skelettpferd|Skeleton Horse; Zombiepferd|Zombie Horse; Händlerlama|Trader Llama` },

  { kat: "Mobs", text: "Nenne einen Mob, der auf zwei Beinen läuft.", a: `
    Zombie; Skelett|Skeleton; Enderman; Dorfbewohner|Villager ||
    Hexe|Witch; Piglin; Plünderer|Pillager; Wüstenzombie|Husk; Eisengolem|Iron Golem; Huhn|Chicken; Ertrunkener|Drowned; Wither-Skelett|Wither Skeleton; Zombifizierter Piglin|Zombified Piglin|Zombie Pigman|Schweinezombie ||
    Magier|Evoker; Diener|Vindicator; Illusionist|Illusioner; Eiswanderer|Stray; Fahrender Händler|Wandering Trader; Zombiedorfbewohner|Zombie Villager; Piglin-Barbar|Piglin-Brutalo|Piglin Brute; Wärter|Warden ||
    Kupfergolem|Copper Golem; Sumpfskelett|Morast|Bogged; Knarz|Knarrer|Creaking|Knarzer; Schreiter|Strider; Papagei|Parrot ||
    Vertrockneter|Parched; Erfrorener|Frostbite; Hühnerreiter|Chicken Jockey; Riese|Giant` },

  { kat: "Mobs", text: "Nenne einen Mob, der auf vier Beinen läuft.", a: `
    Schwein|Pig; Kuh|Cow; Schaf|Sheep; Pferd|Horse; Wolf; Katze|Cat ||
    Esel|Donkey; Maultier|Mule; Lama|Llama; Fuchs|Fox; Kaninchen|Rabbit; Panda; Eisbär|Polar Bear; Mooshroom|Pilzkuh; Ziege|Goat; Creeper ||
    Ozelot|Ocelot; Dromedar|Kamel|Camel; Hoglin; Zoglin; Verwüster|Ravager; Gürteltier|Armadillo; Axolotl; Frosch|Frog ||
    Schildkröte|Turtle; Skelettpferd|Skeleton Horse; Zombiepferd|Zombie Horse ||
    Händlerlama|Trader Llama; Killer-Kaninchen|Killerhase|Killer Bunny; Zombiedromedar|Camel Husk` },

  { kat: "Mobs", text: "Nenne einen Mob, der auch in der echten Tierwelt existiert.", a: `
    Schwein|Pig; Kuh|Cow; Schaf|Sheep; Huhn|Chicken; Pferd|Horse; Wolf; Katze|Cat ||
    Kaninchen|Rabbit; Papagei|Parrot; Fuchs|Fox; Panda; Eisbär|Polar Bear; Esel|Donkey; Spinne|Spider; Fledermaus|Bat; Biene|Bee; Lama|Llama ||
    Kabeljau|Cod; Lachs|Salmon; Tropenfisch|Tropical Fish; Kugelfisch|Pufferfish; Tintenfisch|Squid; Delfin|Dolphin; Schildkröte|Turtle; Ziege|Goat; Maultier|Mule; Ozelot|Ocelot; Frosch|Frog; Axolotl; Dromedar|Kamel|Camel; Gürteltier|Armadillo ||
    Kaulquappe|Tadpole; Nautilus ||
    Silberfischchen|Silverfish` },

  { kat: "Mobs", text: "Nenne einen Mob, den man züchten kann.", a: `
    Schwein|Pig; Kuh|Cow; Schaf|Sheep; Huhn|Chicken; Pferd|Horse ||
    Wolf; Katze|Cat; Kaninchen|Rabbit; Esel|Donkey; Lama|Llama; Fuchs|Fox; Panda; Biene|Bee ||
    Axolotl; Schildkröte|Turtle; Frosch|Frog; Dorfbewohner|Villager; Ozelot|Ocelot ||
    Ziege|Goat; Dromedar|Kamel|Camel; Mooshroom|Pilzkuh ||
    Gürteltier|Armadillo; Händlerlama|Trader Llama; Hoglin; Schreiter|Strider; Schnüffler|Sniffer` },

  { kat: "Blöcke", text: "Nenne ein Erz.", a: `
    Eisenerz|Eisen|Iron|Iron Ore|Tiefenschiefer-Eisenerz|Deepslate Iron Ore; Diamanterz|Diamant|Diamond|Diamond Ore|Tiefenschiefer-Diamanterz|Deepslate Diamond Ore; Golderz|Gold|Gold Ore|Tiefenschiefer-Golderz|Deepslate Gold Ore; Steinkohle|Kohleerz|Kohle|Coal|Coal Ore|Tiefenschiefer-Steinkohle|Tiefenschiefer-Kohleerz|Deepslate Coal Ore ||
    Redstone-Erz|Redstone|Redstone Ore|Tiefenschiefer-Redstone-Erz|Deepslate Redstone Ore; Lapislazulierz|Lapislazuli|Lapiserz|Lapis|Lapis Lazuli|Lapis Lazuli Ore|Tiefenschiefer-Lapislazulierz|Deepslate Lapis Lazuli Ore; Smaragderz|Smaragd|Emerald|Emerald Ore|Tiefenschiefer-Smaragderz|Deepslate Emerald Ore ||
    Kupfererz|Kupfer|Copper|Copper Ore|Tiefenschiefer-Kupfererz|Deepslate Copper Ore; Netherquarzerz|Netherquarz|Nether Quartz Ore|Nether Quartz|Quarz|Quartz ||
    Nethergolderz|Nethergold|Nether Gold Ore ||
    Antiker Schrott|Antiker Schutt|Ancient Debris|Netherit|Netherite` },

  { kat: "Blöcke", text: "Nenne einen Stein- oder Gesteinsblock.", a: `
    Stein|Stone; Bruchstein|Cobblestone; Granit|Granite; Diorit|Diorite; Andesit|Andesite; Obsidian ||
    Tiefenschiefer|Deepslate; Sandstein|Sandstone; Netherrack; Endstein|End Stone; Basalt; Tuffstein|Tuff; Kalzit|Calcite; Schwarzstein|Blackstone; Prismarin|Prismarine; Steinziegel|Stone Bricks; Ziegelsteine|Bricks ||
    Roter Sandstein|Red Sandstone; Bemooster Bruchstein|Moosiger Bruchstein|Mossy Cobblestone; Bemooste Steinziegel|Moosiger Steinziegel|Mossy Stone Bricks; Polierter Granit|Polished Granite; Polierter Diorit|Polished Diorite; Polierter Andesit|Polished Andesite; Glatter Stein|Smooth Stone; Gemeißelte Steinziegel|Gemeißelter Steinziegel|Chiseled Stone Bricks; Rissige Steinziegel|Rissiger Steinziegel|Cracked Stone Bricks; Polierter Tiefenschiefer|Polished Deepslate; Tiefenschieferziegel|Deepslate Bricks; Weinender Obsidian|Crying Obsidian; Glatter Basalt|Smooth Basalt; Polierter Basalt|Polished Basalt; Polierter Schwarzstein|Polished Blackstone; Tuffsteinziegel|Tuffziegel|Tuff Bricks; Schlammziegel|Mud Bricks ||
    Netherziegel|Nether Bricks; Rote Netherziegel|Roter Netherziegel|Red Nether Bricks; Endsteinziegel|End Stone Bricks; Prismarinziegel|Prismarine Bricks; Dunkler Prismarin|Dark Prismarine; Polierter Tuffstein|Polierter Tuff|Polished Tuff; Gemeißelter Tiefenschiefer|Chiseled Deepslate; Bruchtiefenschiefer|Cobbled Deepslate; Rissige Tiefenschieferziegel|Cracked Deepslate Bricks; Tiefenschieferfliesen|Deepslate Tiles; Polierte Schwarzsteinziegel|Polished Blackstone Bricks; Gemeißelter Sandstein|Chiseled Sandstone; Glatter Sandstein|Smooth Sandstone; Geschnittener Sandstein|Cut Sandstone; Gemeißelter Tuffstein|Gemeißelter Tuff|Chiseled Tuff; Tropfsteinblock|Dripstone Block; Gemeißelte Netherziegel|Gemeißelter Netherziegel|Chiseled Nether Bricks; Zinnober|Cinnabar; Schwefel|Sulfur; Zinnoberziegel|Cinnabar Bricks; Schwefelziegel|Sulfur Bricks; Polierter Kalzit|Polished Calcite; Quarzblock|Quartz Block; Befallener Stein|Infested Stone; Rissige Tiefenschieferfliesen|Cracked Deepslate Tiles; Gemeißelter roter Sandstein|Chiseled Red Sandstone ||
    Verstärkter Tiefenschiefer|Reinforced Deepslate; Polierter Zinnober|Polished Cinnabar; Polierter Schwefel|Polished Sulfur; Gemeißelter Zinnober|Chiseled Cinnabar; Gemeißelter Schwefel|Chiseled Sulfur; Reaktiver Schwefel|Potent Sulfur; Polierte Kalzitziegel|Polished Calcite Bricks; Kalzitsäule|Calcite Pillar; Gemeißelter Seelenfels|Chiseled Soulshale; Rissige Netherziegel|Cracked Nether Bricks; Gemeißelter polierter Schwarzstein|Chiseled Polished Blackstone; Rissige polierte Schwarzsteinziegel|Cracked Polished Blackstone Bricks; Gemeißelte Tuffsteinziegel|Gemeißelter Tuffziegel|Chiseled Tuff Bricks` },

  { kat: "Blöcke", text: "Nenne einen Block, der Licht abgibt.", a: `
    Fackel|Torch; Leuchtstein|Glowstone; Laterne|Lantern; Lava; Redstone-Lampe|Redstone Lamp; Leuchtfeuer|Beacon ||
    Seelenfackel|Soul Torch; Seelenlaterne|Soul Lantern; Kürbislaterne|Jack o'Lantern; Seelaterne|Meereslaterne|Sea Lantern; Magmablock|Magma Block; Lagerfeuer|Campfire; Feuer|Fire; Redstone-Fackel|Redstone Torch; Kerze|Candle; Endstab|End Rod; Netherportal|Nether Portal ||
    Froschlicht|Froglight|Ockernes Froschlicht|Perlmutternes Froschlicht|Junggrünes Froschlicht; Pilzlicht|Shroomlight|Glutpilz; Weinender Obsidian|Crying Obsidian; Kupferleuchte|Copper Bulb; Endertruhe|Ender Chest|Enderkiste; Leuchtflechte|Glow Lichen; Lichtblock|Light Block; Seelenlagerfeuer|Soul Campfire; Seelenfeuer|Soul Fire; Meeresgurke|Seegurke|Sea Pickle; Leuchtbeeren|Glühbeeren|Glow Berries; Aquisator|Conduit; Seelenanker|Respawn-Anker|Respawn Anchor; Amethysthaufen|Amethystcluster|Amethyst Cluster; Ofen|Furnace; Schmelzofen|Hochofen|Blast Furnace; Räucherofen|Smoker; Kupferfackel|Copper Torch; Kupferlaterne|Copper Lantern ||
    Große Amethystknospe|Large Amethyst Bud; Mittlere Amethystknospe|Medium Amethyst Bud; Sculk-Katalysator|Sculk Catalyst; Sculk-Sensor|Sculk Sensor; Kalibrierter Sculk-Sensor|Calibrated Sculk Sensor; Endportal|Enderportal|End Portal; Redstone-Erz|Redstone Ore; Kuchen mit Kerze|Candle Cake; Lavakessel|Lava Cauldron; Prüfungs-Spawner|Trial Spawner; Tresor|Vault; Glühwürmchenbusch|Firefly Bush; Endtransitportal|End Gateway ||
    Drachenei|Dragon Egg; Endportalrahmen|Enderportalrahmen|End Portal Frame; Braustand|Brauständer|Brewing Stand; Brauner Pilz|Brown Mushroom; Kleine Amethystknospe|Small Amethyst Bud` },

  { kat: "Blöcke", text: "Nenne eine Blume, die man im Spiel findet.", a: `
    Löwenzahn|Dandelion; Mohn|Poppy; Sonnenblume|Sunflower; Rosenstrauch|Rose Bush|Rose; Rote Tulpe|Red Tulip|Tulpe|Tulip ||
    Blaue Orchidee|Blauorchidee|Blue Orchid|Orchidee|Orchid; Zierlauch|Allium; Porzellansternchen|Azure Bluet; Kornblume|Cornflower; Maiglöckchen|Lily of the Valley; Flieder|Lilac; Pfingstrose|Peony; Margerite|Wiesenmargerite|Oxeye Daisy; Wither-Rose|Wither Rose; Orange Tulpe|Orange Tulip ||
    Weiße Tulpe|White Tulip; Rosa Tulpe|Pink Tulip; Fackellilie|Torchflower; Kannenpflanze|Krugpflanze|Pitcher Plant; Sporenblüte|Spore Blossom; Blühende Azalee|Flowering Azalea|Azalee|Azalea; Geöffnete Augenblüte|Offene Augenblüte|Open Eyeblossom; Geschlossene Augenblüte|Closed Eyeblossom ||
    Rosa Blütenblätter|Pink Petals; Augenblüte|Eyeblossom; Goldener Löwenzahn|Golden Dandelion; Chorusblüte|Chorusblume|Chorus Flower ||
    Kaktusblüte|Cactus Flower; Wildblumen|Wildflowers; Blühendes Azaleenlaub|Flowering Azalea Leaves` },

  { kat: "Mobs", text: "Nenne einen Mob, der aus der Ferne angreift.", a: `
    Skelett|Skeleton; Ghast; Lohe|Blaze; Hexe|Witch; Plünderer|Pillager ||
    Eiswanderer|Stray; Sumpfskelett|Morast|Bogged; Wither; Wächter|Guardian; Großwächter|Ältester Wächter|Elder Guardian; Shulker; Schneegolem|Snow Golem; Ertrunkener|Drowned; Enderdrache|Ender Dragon; Piglin ||
    Böe|Windböe|Breeze|Brise; Lama|Llama; Händlerlama|Trader Llama; Wärter|Warden; Magier|Evoker; Illusionist|Illusioner ||
    Vertrockneter|Parched; Erfrorener|Frostbite; Skelettreiter|Skeleton Horseman ||
    Spinnenreiter|Spider Jockey` },

  
  { kat: "Blöcke", text: "Nenne einen Block, der beim Rechtsklick ein Menü öffnet.", a: `
    Werkbank|Crafting Table; Ofen|Furnace; Truhe|Chest; Amboss|Anvil; Zaubertisch|Enchanting Table; Braustand|Brauständer|Brewing Stand ||
    Endertruhe|Enderkiste|Ender Chest; Schmelzofen|Hochofen|Blast Furnace; Räucherofen|Smoker; Fass|Barrel; Trichter|Hopper; Werfer|Dispenser; Spender|Dropper; Schleifstein|Grindstone; Steinsäge|Stonecutter; Webstuhl|Loom; Kartentisch|Cartography Table; Schmiedetisch|Smithing Table; Shulkerkiste|Shulker Box; Leuchtfeuer|Beacon ||
    Redstone-Truhe|Fallentruhe|Trapped Chest; Werker|Handwerker|Crafter; Befehlsblock|Kommandoblock|Command Block; Lesepult|Lectern; Schild|Sign; Konstruktionsblock|Strukturblock|Structure Block ||
    Ketten-Befehlsblock|Kettenkommandoblock|Chain Command Block; Wiederhol-Befehlsblock|Wiederholender Kommandoblock|Repeating Command Block; Hängeschild|Hanging Sign; Kupfertruhe|Copper Chest ||
    Verbundblock|Puzzleblock|Jigsaw Block` },

  { kat: "Blöcke", text: "Nenne einen Block, den man nur mit Behutsamkeit unverändert abbauen kann.", a: `
    Glas|Glass; Eis|Ice; Grasblock|Grass Block; Stein|Stone; Glasscheibe|Glass Pane ||
    Diamanterz|Diamond Ore; Steinkohle|Kohleerz|Coal Ore; Myzel|Mycelium; Podsol|Podzol; Packeis|Packed Ice; Bücherregal|Bookshelf; Leuchtstein|Glowstone; Seelaterne|Meereslaterne|Sea Lantern; Ton|Clay; Schneeblock|Snow Block; Melone|Melon; Gefärbtes Glas|Stained Glass; Endertruhe|Enderkiste|Ender Chest ||
    Eisenerz|Iron Ore; Golderz|Gold Ore; Smaragderz|Emerald Ore; Lapislazulierz|Lapis Lazuli Ore; Redstone-Erz|Redstone Ore; Kupfererz|Copper Ore; Netherquarzerz|Nether Quartz Ore; Nethergolderz|Nether Gold Ore; Tiefenschiefer|Deepslate; Blaueis|Blaues Eis|Blue Ice; Korallen|Coral|Orgelkoralle|Röhrenkoralle|Tube Coral|Hirnkoralle|Brain Coral|Blasenkoralle|Bubble Coral|Feuerkoralle|Fire Coral|Geweihkoralle|Hornkoralle|Horn Coral; Sculk; Amethysthaufen|Amethystcluster|Amethyst Cluster; Gefärbte Glasscheibe|Stained Glass Pane || Korallenblock|Coral Block; Korallenfächer|Coral Fan; Schildkrötenei|Turtle Egg; Lagerfeuer|Campfire; Seelenlagerfeuer|Soul Campfire; Befallener Stein|Infested Stone; Karmesin-Nezel|Crimson Nylium|Wirr-Nezel|Warped Nylium; Sculk-Sensor|Sculk Sensor; Sculk-Katalysator|Sculk Catalyst; Große Amethystknospe|Large Amethyst Bud; Mittlere Amethystknospe|Medium Amethyst Bud; Bienennest|Bee Nest ||
    Sculk-Kreischer|Sculk-Schreier|Sculk Shrieker; Sculk-Ader|Sculk Vein; Kleine Amethystknospe|Small Amethyst Bud; Kalibrierter Sculk-Sensor|Calibrated Sculk Sensor` },

  
  
  { kat: "Blöcke", text: "Nenne einen Block, den man am schnellsten mit der Schaufel abbaut.", a: `
    Erde|Dirt; Grasblock|Grass Block; Sand; Kies|Gravel; Ton|Clay ||
    Myzel|Mycelium; Podsol|Podzol; Roter Sand|Red Sand; Schnee|Snow|Schneeschicht|Snow Layer; Seelensand|Soul Sand; Seelenerde|Soul Soil; Schlamm|Mud; Grobe Erde|Coarse Dirt; Wurzelerde|Wurzelboden|Rooted Dirt; Ackerboden|Ackerland|Farmland; Trampelpfad|Erdpfad|Dirt Path|Grasweg ||
    Trockenbeton|Betonpulver|Concrete Powder; Schneeblock|Snow Block ||
    Seltsamer Sand|Verdächtiger Sand|Suspicious Sand; Schlammige Mangrovenwurzeln|Muddy Mangrove Roots; Schneeziegel|Snow Bricks ||
    Seltsamer Kies|Verdächtiger Kies|Suspicious Gravel` },

  { kat: "Blöcke", text: "Nenne einen Block, den es auch als Mauer gibt.", a: `
    Bruchstein|Cobblestone; Steinziegel|Stone Bricks; Sandstein|Sandstone; Ziegelsteine|Bricks; Granit|Granite; Diorit|Diorite; Andesit|Andesite ||
    Bemooster Bruchstein|Moosiger Bruchstein|Mossy Cobblestone; Bemooste Steinziegel|Moosiger Steinziegel|Mossy Stone Bricks; Roter Sandstein|Red Sandstone; Netherziegel|Nether Bricks; Rote Netherziegel|Roter Netherziegel|Red Nether Bricks; Endsteinziegel|End Stone Bricks; Prismarin|Prismarine; Schwarzstein|Blackstone; Bruchtiefenschiefer|Cobbled Deepslate; Schlammziegel|Mud Bricks ||
    Polierter Schwarzstein|Polished Blackstone; Polierter Tiefenschiefer|Polished Deepslate; Tiefenschieferziegel|Deepslate Bricks; Tuffstein|Tuff ||
    Polierte Schwarzsteinziegel|Polished Blackstone Bricks; Tiefenschieferfliesen|Deepslate Tiles; Polierter Tuffstein|Polierter Tuff|Polished Tuff; Tuffsteinziegel|Tuffziegel|Tuff Bricks; Kalzit|Calcite; Zinnober|Cinnabar; Schwefel|Sulfur; Packeisziegel|Packed Ice Bricks; Schneeziegel|Snow Bricks ||
    Harzziegel|Resin Bricks; Polierter Zinnober|Polished Cinnabar; Zinnoberziegel|Cinnabar Bricks; Polierter Schwefel|Polished Sulfur; Schwefelziegel|Sulfur Bricks; Polierter Kalzit|Polished Calcite; Polierte Kalzitziegel|Polished Calcite Bricks` },

  { kat: "Blöcke", text: "Nenne einen Block, der aus Holz besteht.", a: `
    Holzbretter|Planks|Bretter|Eichenholzbretter|Oak Planks; Eichenstamm|Oak Log; Truhe|Chest; Werkbank|Crafting Table; Tür|Door; Zaun|Fence ||
    Fass|Barrel; Bücherregal|Bookshelf; Notenblock|Note Block; Plattenspieler|Jukebox; Falltür|Trapdoor; Treppe|Stairs; Stufe|Slab; Schild|Sign; Knopf|Button; Druckplatte|Pressure Plate; Zauntor|Fence Gate; Leiter|Ladder; Komposter|Composter; Webstuhl|Loom; Kartentisch|Cartography Table; Schmiedetisch|Smithing Table; Lesepult|Lectern; Bognertisch|Fletching Table ||
    Fichtenstamm|Spruce Log; Birkenstamm|Birch Log; Tropenbaumstamm|Dschungelstamm|Jungle Log; Akazienstamm|Acacia Log; Schwarzeichenstamm|Dark Oak Log; Mangrovenstamm|Mangrove Log; Kirschstamm|Cherry Log; Blasseichenstamm|Pale Oak Log; Entrindeter Eichenstamm|Stripped Oak Log; Bambusblock|Block of Bamboo; Redstone-Truhe|Fallentruhe|Trapped Chest; Bienenstock|Beehive; Hängeschild|Hanging Sign; Gerüst|Scaffolding; Eichenholz|Oak Wood|Holz|Wood ||
    Karmesinbretter|Crimson Planks; Wirrbretter|Warped Planks; Bambusmosaik|Bamboo Mosaic; Gearbeitetes Bücherregal|Gemeißeltes Bücherregal|Chiseled Bookshelf; Pappelstamm|Poplar Log; Regal|Shelf|Holzregal; Karmesinstiel|Crimson Stem|Wirrstiel|Warped Stem ||
    Mangrovenwurzeln|Mangrove Roots; Schlammige Mangrovenwurzeln|Schlammbedeckte Mangrovenwurzeln|Muddy Mangrove Roots` },

  { kat: "Blöcke", text: "Nenne einen Block, den man aus mehreren gleichen Gegenständen herstellt.", a: `
    Eisenblock|Iron Block|Block of Iron; Goldblock|Gold Block|Block of Gold; Diamantblock|Diamond Block|Block of Diamond; Smaragdblock|Emerald Block|Block of Emerald; Kohleblock|Coal Block|Block of Coal; Redstone-Block|Redstone Block|Block of Redstone ||
    Lapislazuliblock|Lapis Lazuli Block|Lapis Block|Block of Lapis Lazuli; Kupferblock|Copper Block|Block of Copper; Netheritblock|Netherite Block|Block of Netherite; Strohballen|Heuballen|Hay Bale; Schleimblock|Slime Block; Knochenblock|Bone Block; Wolle|Wool; Quarzblock|Quartz Block|Block of Quartz; Schneeblock|Snow Block; Honigblock|Honey Block; Ziegelsteine|Bricks; Werkbank|Crafting Table; Ofen|Furnace; Truhe|Chest ||
    Ton|Clay|Tonblock; Honigwabenblock|Honeycomb Block; Amethystblock|Block of Amethyst|Amethyst Block; Packeis|Packed Ice; Blaueis|Blaues Eis|Blue Ice; Prismarin|Prismarine; Prismarinziegel|Prismarine Bricks; Netherziegel|Nether Bricks; Netherwarzenblock|Nether Wart Block; Leuchtstein|Glowstone; Sandstein|Sandstone; Roter Sandstein|Red Sandstone; Steinziegel|Stone Bricks; Magmablock|Magma Block; Eisengitter|Iron Bars; Eisentür|Iron Door; Glasscheibe|Glass Pane; Leiter|Ladder ||
    Melone|Melon Block|Melonenblock; Getrockneter Seetangblock|Trockener Tangblock|Dried Kelp Block; Roheisenblock|Block of Raw Iron; Rohkupferblock|Block of Raw Copper; Rohgoldblock|Block of Raw Gold; Purpurblock|Purpur Block; Tropfsteinblock|Dripstone Block; Quarzziegel|Quartz Bricks; Endsteinziegel|End Stone Bricks; Bambusblock|Block of Bamboo; Kessel|Cauldron; Geschnittener Kupferblock|Cut Copper; Kupferrost|Copper Grate; Polierter Granit|Polished Granite|Polierter Diorit|Polierter Andesit; Tiefenschieferziegel|Deepslate Bricks; Packeisziegel|Packed Ice Bricks; Schneeziegel|Snow Bricks ||
    Harzblock|Block of Resin; Harzziegel|Resin Bricks` },

  /* ================= ITEMS & WELT ================= */
  { kat: "Items", text: "Nenne ein Werkzeug oder eine Waffe.", a: `
    Schwert|Sword|Holzschwert|Wooden Sword|Kupferschwert|Copper Sword|Steinschwert|Stone Sword|Eisenschwert|Iron Sword|Goldschwert|Golden Sword|Diamantschwert|Diamond Sword|Netheritschwert|Netherite Sword; Spitzhacke|Pickaxe|Holzspitzhacke|Wooden Pickaxe|Kupferspitzhacke|Copper Pickaxe|Steinspitzhacke|Stone Pickaxe|Eisenspitzhacke|Iron Pickaxe|Goldspitzhacke|Golden Pickaxe|Diamantspitzhacke|Diamond Pickaxe|Netheritspitzhacke|Netherite Pickaxe|Picke; Axt|Axe|Holzaxt|Wooden Axe|Kupferaxt|Copper Axe|Steinaxt|Stone Axe|Eisenaxt|Iron Axe|Goldaxt|Golden Axe|Diamantaxt|Diamond Axe|Netheritaxt|Netherite Axe; Bogen|Bow ||
    Schaufel|Shovel|Holzschaufel|Wooden Shovel|Kupferschaufel|Copper Shovel|Steinschaufel|Stone Shovel|Eisenschaufel|Iron Shovel|Goldschaufel|Golden Shovel|Diamantschaufel|Diamond Shovel|Netheritschaufel|Netherite Shovel; Hacke|Hoe|Holzhacke|Wooden Hoe|Kupferhacke|Copper Hoe|Steinhacke|Stone Hoe|Eisenhacke|Iron Hoe|Goldhacke|Golden Hoe|Diamanthacke|Diamond Hoe|Netherithacke|Netherite Hoe; Angel|Angelrute|Fishing Rod; Armbrust|Crossbow; Dreizack|Trident; Feuerzeug|Flint and Steel|Feuerstein und Stahl; Schere|Shears ||
    Streitkolben|Mace; Speer|Spear|Holzspeer|Steinspeer|Kupferspeer|Eisenspeer|Goldspeer|Diamantspeer|Netheritspeer; Schild|Shield; Eimer|Bucket|Wassereimer|Lavaeimer; Kompass|Compass; Fernrohr|Spyglass ||
    Pfeil|Arrow|Spektralpfeil|Spectral Arrow|Getränkter Pfeil|Tipped Arrow; Uhr|Clock; Leine|Lead; Schneeball|Snowball; Feuerkugel|Fire Charge; Bündel|Bundle; Bergungskompass|Recovery Compass; Feuerwerksrakete|Firework Rocket; Enderperle|Ender Pearl; Wurftrank|Splash Potion ||
    Pinsel|Brush; Windkugel|Windladung|Wind Charge; Karottenrute|Karotte am Stock|Carrot on a Stick; Wirrpilzrute|Wirrpilz am Stock|Warped Fungus on a Stick; Debug-Stab|Debug Stick` },
  { kat: "Items", text: "Nenne etwas, das man essen kann.", a: `
    Brot|Bread; Apfel|Apple; Goldener Apfel|Golden Apple; Steak; Karotte|Carrot; Kuchen|Cake ||
    Ofenkartoffel|Gebackene Kartoffel|Baked Potato; Kartoffel|Potato; Keks|Cookie; Melonenscheibe|Melone|Melon Slice; Gebratenes Schweinefleisch|Cooked Porkchop|Schweinekotelett; Verrottetes Fleisch|Faules Fleisch|Rotten Flesh; Pilzsuppe|Mushroom Stew; Gebratenes Hühnchen|Cooked Chicken ||
    Verzauberter goldener Apfel|Enchanted Golden Apple|Notch Apfel|Notch Apple; Goldene Karotte|Golden Carrot; Kürbiskuchen|Pumpkin Pie; Süßbeeren|Sweet Berries; Leuchtbeeren|Glühbeeren|Glow Berries; Honigflasche|Honey Bottle; Getrockneter Seetang|Trockener Seetang|Dried Kelp; Gebratener Lachs|Cooked Salmon; Gebratener Kabeljau|Cooked Cod; Roher Lachs|Raw Salmon; Roher Kabeljau|Raw Cod; Rohes Hühnchen|Raw Chicken; Rohes Rindfleisch|Raw Beef; Rohes Schweinefleisch|Raw Porkchop ||
    Gebratenes Hammelfleisch|Cooked Mutton; Rohes Hammelfleisch|Raw Mutton; Gebratenes Kaninchen|Cooked Rabbit; Rohes Kaninchen|Raw Rabbit; Rote Bete|Beetroot; Borschtsch|Rote-Bete-Suppe|Beetroot Soup; Kaninchenragout|Rabbit Stew; Giftige Kartoffel|Poisonous Potato; Spinnenauge|Spider Eye; Chorusfrucht|Chorus Fruit; Tropenfisch|Tropical Fish; Kugelfisch|Pufferfish ||
    Seltsame Suppe|Verdächtiger Eintopf|Suspicious Stew` },
  { kat: "Items", text: "Nenne eine Verzauberung.", a: `
    Schärfe|Sharpness; Reparatur|Mending; Haltbarkeit|Unbreaking; Effizienz|Efficiency; Glück|Fortune; Plünderung|Looting ||
    Schutz|Protection; Behutsamkeit|Silk Touch; Unendlichkeit|Infinity; Stärke|Power; Feuerschutz|Fire Protection; Federfall|Feather Falling; Verbrennung|Fire Aspect; Rückstoß|Knockback; Dornen|Thorns; Wasserläufer|Depth Strider ||
    Fluch der Bindung|Curse of Binding|Bindung; Fluch des Verschwindens|Curse of Vanishing|Verschwinden; Explosionsschutz|Blast Protection; Schussschutz|Projektilschutz|Projectile Protection; Atmung|Respiration; Wasseraffinität|Aqua Affinity; Eisläufer|Frostläufer|Frost Walker; Seelenläufer|Soul Speed; Bann|Smite; Nemesis der Gliederfüßer|Bane of Arthropods; Schlag|Punch; Flamme|Flame; Köder|Lure; Glück des Meeres|Luck of the Sea; Treue|Loyalty; Mehrfachschuss|Multishot; Durchschuss|Piercing; Schnellladen|Quick Charge ||
    Sog|Riptide; Entladung|Blitzschlag|Channeling; Harpune|Aufspießen|Impaling; Schwungkraft|Sweeping Edge|Sweeping ||
    Dichte|Density; Durchbruch|Breach; Windstoß|Wind Burst; Huschen|Schleichtempo|Swift Sneak|Schnelles Schleichen; Ausfallschritt|Lunge` },
  { kat: "Items", text: "Nenne einen Statuseffekt.", a: `
    Schnelligkeit|Geschwindigkeit|Speed; Regeneration; Stärke|Strength; Unsichtbarkeit|Invisibility; Nachtsicht|Night Vision; Vergiftung|Poison ||
    Langsamkeit|Slowness; Eile|Haste; Sprungkraft|Jump Boost; Feuerresistenz|Fire Resistance; Unterwasseratmung|Wasseratmung|Water Breathing; Resistenz|Resistance; Schwäche|Weakness; Verdorrung|Verwelken|Wither; Blindheit|Blindness; Hunger; Absorption; Sanfter Fall|Langsames Fallen|Slow Falling ||
    Abbaulähmung|Mining Fatigue; Direktheilung|Sofortheilung|Instant Health; Direktschaden|Instant Damage; Übelkeit|Nausea; Extraenergie|Zusatzherzen|Health Boost; Sättigung|Saturation; Leuchten|Glowing; Schwebekraft|Schwebe|Levitation; Glück|Luck; Pech|Bad Luck; Meereskraft|Conduit-Kraft|Conduit Power; Gunst des Delfins|Delfingunst|Dolphin's Grace; Drohendes Unheil|Unheil|Bad Omen; Held des Dorfes|Hero of the Village; Dunkelheit|Darkness ||
    Drohender Überfall|Raid-Omen|Raid Omen; Drohende Prüfung|Prüfungs-Omen|Trial Omen; Frost|Freezing ||
    Windgeladen|Wind Charged; Schleimen|Triefend|Oozing; Befallen|Infested; Weben|Gewebt|Weaving; Atem des Nautilus|Breath of the Nautilus` },
  { kat: "Items", text: "Nenne etwas, das man von Dorfbewohnern oder dem Fahrenden Händler kaufen kann.", a: `
    Verzaubertes Buch|Enchanted Book|Zauberbuch; Brot|Bread; Diamantspitzhacke|Diamond Pickaxe; Apfel|Apple; Glocke|Bell ||
    Karte|Map|Leere Karte; Kuchen|Cake; Keks|Cookie; Glas|Glass; Bücherregal|Bookshelf; Enderperle|Ender Pearl; Lapislazuli|Lapis Lazuli; Redstone-Staub|Redstone; Pfeil|Arrow; Bogen|Bow; Schere|Shears; Eisenschwert|Iron Sword ||
    Laterne|Lantern; Kompass|Compass; Uhr|Clock; Namensschild|Name Tag; Sattel|Saddle; Bett|Bed; Wolle|Wool; Teppich|Carpet; Banner; Eisenhelm|Iron Helmet; Eisenharnisch|Eisenbrustplatte|Iron Chestplate; Eisenbeinschutz|Eisenhose|Iron Leggings; Eisenstiefel|Iron Boots; Diamantschwert|Diamond Sword; Diamantaxt|Diamond Axe; Diamantschaufel|Diamond Shovel; Diamanthelm|Diamond Helmet; Kürbiskuchen|Pumpkin Pie; Goldene Karotte|Golden Carrot; Schild|Shield; Kettenrüstung|Chainmail Armor|Kettenhemd|Kettenhaube|Kettenhose|Kettenstiefel; Lagerfeuer|Campfire; Rahmen|Item Frame; Leuchtstein|Glowstone; Farbstoff|Dye; Angel|Fishing Rod; Setzling|Sapling|Eichensetzling; Gebratenes Hühnchen|Cooked Chicken; Gebratenes Schweinefleisch|Cooked Porkchop; Feuerstein|Flint; Kürbis|Pumpkin; Quarzblock|Quartz Block ||
    Erfahrungsfläschchen|Flasche mit Erfahrung|Fläschchen mit Erfahrung|Bottle o' Enchanting; Getränkter Pfeil|Tipped Arrow; Armbrust|Crossbow; Lederner Rossharnisch|Lederpferderüstung|Leather Horse Armor; Lederkappe|Leather Cap; Lederjacke|Leather Tunic; Lederhose|Leather Pants; Lederstiefel|Leather Boots; Keramik|Terracotta; Glasierte Keramik|Glazed Terracotta; Entdeckerkarte|Explorer Map|Schatzkarte; Kabeljaueimer|Bucket of Cod; Kugelfischeimer|Bucket of Pufferfish; Tropenfischeimer|Bucket of Tropical Fish; Trank|Potion|Unsichtbarkeitstrank; Gebratener Kabeljau|Cooked Cod; Gebratener Lachs|Cooked Salmon; Kaninchenragout|Rabbit Stew; Schwarzpulver|Gunpowder; Polierter Granit|Polished Granite|Polierter Diorit|Polierter Andesit; Gemeißelte Steinziegel|Chiseled Stone Bricks; Sand; Roter Sand|Red Sand; Kaktus|Cactus; Zuckerrohr|Sugar Cane; Seetang|Kelp; Baumstamm|Log|Eichenstamm; Blume|Flower; Weizenkörner|Wheat Seeds|Samen; Kürbiskerne|Pumpkin Seeds; Melonenkerne|Melon Seeds; Ziegel|Ziegelstein|Brick; Gemälde|Painting; Glitzernde Melonenscheibe|Glistering Melon Slice; Eisenschaufel|Iron Shovel; Eisenspitzhacke|Iron Pickaxe; Steinaxt|Stone Axe; Diamanthacke|Diamond Hoe; Eisenaxt|Iron Axe; Diamantharnisch|Diamantbrustplatte|Diamond Chestplate; Diamantbeinschutz|Diamanthose|Diamond Leggings; Diamantstiefel|Diamond Boots; Steinhacke|Stone Hoe; Podsol|Podzol; Wurzelerde|Rooted Dirt; Korallenblock|Coral Block; Seerosenblatt|Lily Pad; Ranken|Vines; Nautilusschale|Nautilus Shell; Seltsame Suppe|Suspicious Stew; Tropfsteinblock|Dripstone Block; Spitzer Tropfstein|Pointed Dripstone; Quarzsäule|Quartz Pillar; Rote-Bete-Samen|Beetroot Seeds; Kerze|Candle; Farn|Fern; Kleines Tropfblatt|Small Dripleaf; Pilz|Mushroom|Brauner Pilz|Roter Pilz; Glühwürmchenbusch|Firefly Bush; Goldener Löwenzahn|Golden Dandelion; Wildblumen|Wildflowers; Hohes Trockengras|Tall Dry Grass; Blassmoosblock|Pale Moss Block; Hängendes Blassmoos|Pale Hanging Moss; Baumpilz|Shelf Mushroom; Eiszapfen|Icicle; Eiskristall|Ice Crystal; Schwefelspitze|Sulfur Spike ||
    Bannervorlage|Banner-Vorlage|Banner Pattern; Packeis|Packed Ice; Blaueis|Blaues Eis|Blue Ice; Moosblock|Moos|Moss Block; Meeresgurke|Seegurke|Sea Pickle; Schleimball|Slimeball; Fichtensetzling|Tannensetzling|Spruce Sapling` },
    { kat: "Items", text: "Nenne ein Item, das ein Mob fallen lässt.", a: `
    Knochen|Bone; Schwarzpulver|Schießpulver|Gunpowder; Faden|String; Verrottetes Fleisch|Faules Fleisch|Rotten Flesh; Pfeil|Arrow; Enderperle|Ender Pearl ||
    Spinnenauge|Spider Eye; Leder|Leather; Feder|Feather; Wolle|Wool; Schleimball|Slimeball; Lohenrute|Blaze Rod; Ghastträne|Ghast Tear; Steak; Kohle|Coal; Eisenbarren|Iron Ingot; Ei|Egg; Smaragd|Emerald; Sattel|Saddle ||
    Rohes Hühnchen|Raw Chicken; Rohes Schweinefleisch|Raw Porkchop|Schweinefleisch; Rohes Rindfleisch|Raw Beef|Rindfleisch; Rohes Hammelfleisch|Hammelfleisch|Mutton; Kaninchenfell|Rabbit Hide; Hasenpfote|Hasenfuß|Rabbit's Foot; Phantomhaut|Phantommembran|Phantom Membrane; Shulker-Schale|Schulkerschale|Shulker Shell; Totem der Unsterblichkeit|Totem of Undying|Totem; Dreizack|Trident; Tintenbeutel|Ink Sac; Netherstern|Nether Star; Magmacreme|Magma Cream; Goldklumpen|Gold Nugget; Karotte|Carrot; Kartoffel|Potato; Roher Kabeljau|Raw Cod; Roher Lachs|Raw Salmon; Rohes Kaninchen|Raw Rabbit; Kupferbarren|Copper Ingot; Goldbarren|Gold Ingot; Schneeball|Snowball; Mohn|Poppy; Creeperkopf|Creeper Head; Zombiekopf|Zombie Head; Skelettschädel|Skeleton Skull; Schallplatte|Music Disc|Musikplatte ||
    Leuchttintenbeutel|Glow Ink Sac; Prismarinscherbe|Prismarinsplitter|Prismarine Shard; Prismarinkristalle|Prismarine Crystals; Wither-Skelettschädel|Witherskelettschädel|Wither Skeleton Skull; Piglinkopf|Piglin Head; Kugelfisch|Pufferfish; Tropenfisch|Tropical Fish; Knochenmehl|Bone Meal; Getränkter Pfeil|Tipped Arrow; Unheilvolle Flasche|Ominous Bottle; Bambus|Bamboo; Pilz|Mushroom|Roter Pilz|Brauner Pilz; Gürteltier-Hornschild|Gürteltierpanzer|Armadillo Scute|Gürteltierschuppe; Gebratenes Hühnchen|Cooked Chicken; Leuchtsteinstaub|Glühsteinstaub|Glowstone Dust; Redstone-Staub|Redstone; Zucker|Sugar; Glasflasche|Glass Bottle; Stock|Stick; Nautilusschale|Nautilusmuschel|Nautilus Shell ||
    Schildkröten-Hornschild|Hornschild|Schildkrötenschuppe|Scute|Turtle Scute; Böenrute|Brisenrute|Breeze Rod; Nasser Schwamm|Wet Sponge; Sculk-Katalysator|Sculk Catalyst; Froschlicht|Froglight; Eiskugel|Ice Ball; Seegras|Seagrass; Schmiedevorlage|Smithing Template` },

  { kat: "Items", text: "Nenne etwas, das man im Ofen als Brennstoff verwenden kann.", a: `
    Kohle|Coal; Holzkohle|Charcoal; Lavaeimer|Lava Bucket; Holzbretter|Bretter|Planks; Baumstamm|Holz|Log ||
    Stock|Stick; Kohleblock|Block of Coal; Lohenrute|Blaze Rod; Setzling|Baumsetzling|Sapling; Wolle|Wool; Werkbank|Crafting Table; Truhe|Chest; Bücherregal|Bookshelf ||
    Bogen|Bow; Angel|Angelrute|Fishing Rod; Holztür|Wooden Door|Tür; Zaun|Fence; Zauntor|Fence Gate; Holzschwert|Wooden Sword; Holzspitzhacke|Wooden Pickaxe; Holzaxt|Wooden Axe; Holzschaufel|Wooden Shovel; Holzhacke|Wooden Hoe; Holztreppe|Wooden Stairs|Treppe; Holzstufe|Holzhalbplatte|Wooden Slab|Halbplatte; Boot|Boat; Leiter|Ladder; Schild|Sign; Teppich|Carpet; Holzknopf|Wooden Button; Holzdruckplatte|Wooden Pressure Plate; Falltür|Trapdoor; Fass|Barrel; Banner; Schüssel|Bowl ||
    Notenblock|Note Block; Lesepult|Pult|Lectern; Webstuhl|Loom; Komposter|Composter; Kartentisch|Cartography Table; Bognertisch|Fletching Table; Schmiedetisch|Smithing Table; Bambus|Bamboo; Armbrust|Crossbow; Redstone-Truhe|Gefangene Truhe|Trapped Chest; Tageslichtsensor|Daylight Detector; Plattenspieler|Jukebox; Gerüst|Scaffolding; Laub|Blätter|Leaves; Toter Busch|Dead Bush; Regal|Shelf|Holzregal; Holzspeer|Wooden Spear ||
    Getrockneter Seetangblock|Trockener Seetang-Block|Block of Dried Kelp|Dried Kelp Block|Seetangblock; Bambusblock|Block of Bamboo; Hängeschild|Hanging Sign; Laubhaufen|Leaf Litter; Mangrovenwurzeln|Mangrove Roots; Azalee|Azalea` },
    { kat: "Items", text: "Nenne einen Trank.", a: `
    Trank der Heilung|Heilung|Heiltrank|Healing; Trank der Schnelligkeit|Schnelligkeit|Geschwindigkeitstrank|Swiftness; Trank der Stärke|Stärke|Stärketrank|Strength; Trank der Regeneration|Regeneration; Trank der Feuerresistenz|Feuerresistenz|Feuerresistenztrank|Fire Resistance; Trank der Nachtsicht|Nachtsicht|Nachtsichttrank|Night Vision ||
    Trank der Unsichtbarkeit|Unsichtbarkeit|Unsichtbarkeitstrank|Invisibility; Trank der Unterwasseratmung|Trank der Wasseratmung|Wasseratmung|Unterwasseratmung|Water Breathing; Trank der Vergiftung|Trank der Giftigkeit|Giftigkeit|Gift|Gifttrank|Vergiftung|Poison; Trank der Schwäche|Schwäche|Weakness; Trank der Langsamkeit|Langsamkeit|Slowness; Trank der Sprungkraft|Trank des Springens|Springen|Sprungkraft|Sprungtrank|Leaping; Trank des sanften Falls|Trank des Langsamen Fallens|Langsames Fallen|Sanfter Fall|Slow Falling; Trank des Schildkrötenmeisters|Schildkrötenmeister|Turtle Master; Trank des Schadens|Trank des Verderbens|Verderben|Schaden|Harming ||
    Wasserflasche|Water Bottle|Wassertrank; Seltsamer Trank|Awkward Potion; Dickflüssiger Trank|Thick Potion; Gewöhnlicher Trank|Fader Trank|Mundane Potion; Wurftrank|Splash Potion; Verweiltrank|Lingering Potion; Trank des Glücks|Glück|Luck ||
    Trank der Windladung|Windladung|Wind Charging; Trank des Webens|Weben|Weaving; Trank des Schleimens|Trank des Triefens|Triefen|Schleimen|Oozing; Trank des Befalls|Befall|Infestation ||
    Trank des Frosts|Frost|Potion of Freezing` },
  { kat: "Welt", text: "Nenne ein Biom.", a: `
    Wüste|Desert; Dschungel|Jungle; Ebene|Ebenen|Plains; Wald|Forest; Ozean|Ocean; Taiga; Nether ||
    Savanne|Savanna; Sumpf|Swamp; Tafelberge|Badlands|Mesa; Verschneite Ebene|Schneeebene|Snowy Plains; Pilzland|Pilzinsel|Mushroom Fields|Mushroom Island; Dunkler Wald|Dunkelwald|Dark Forest; Birkenwald|Birch Forest; Strand|Beach; Fluss|River; Das Ende|End|Das End|The End ||
    Kirschberghain|Kirschhain|Cherry Grove; Mangrovensumpf|Mangrove Swamp; Üppige Höhlen|Lush Caves; Tropfsteinhöhlen|Dripstone Caves; Tiefes Dunkel|Deep Dark; Vereiste Gipfel|Gefrorene Gipfel|Frozen Peaks; Zerklüftete Gipfel|Jagged Peaks; Steinige Gipfel|Felsige Gipfel|Stony Peaks; Verschneite Hänge|Snowy Slopes; Berghain|Hain|Grove; Alm|Wiese|Meadow; Eiszapfentundra|Eisstacheln|Ice Spikes; Bambusdschungel|Bamboo Jungle; Blumenwald|Flower Forest; Sonnenblumenebene|Sunflower Plains; Verschneite Taiga|Snowy Taiga; Vereister Ozean|Gefrorener Ozean|Frozen Ocean; Tiefsee|Deep Ocean; Nether-Ödland|Netherödland|Nether Wastes; Seelensandtal|Soul Sand Valley; Karmesinwald|Crimson Forest; Wirrwald|Warped Forest; Basaltdeltas|Basaltdelta ||
    Abgetragene Tafelberge|Erodierte Tafelberge|Eroded Badlands; Bewaldete Tafelberge|Wooded Badlands; Lichter Dschungel|Sparse Jungle; Warmer Ozean|Warm Ocean; Lauwarmer Ozean|Lukewarm Ocean; Kalter Ozean|Cold Ocean; Zerzauste Hügel|Windgepeitschte Hügel|Windswept Hills; Zerzauster Wald|Windgepeitschter Wald|Windswept Forest; Zerzauste Savanne|Windgepeitschte Savanne|Windswept Savanna; Savannenhochebene|Savannenplateau|Savanna Plateau; Verschneiter Strand|Snowy Beach; Vereister Fluss|Gefrorener Fluss|Frozen River; Steinige Küste|Steinküste|Stony Shore; Blasser Garten|Fahler Garten|Pale Garden; End-Hochland|Endinseln|End Highlands; End-Mittelland|Äußere Endinseln|End Midlands; Kleine Endinseln|Small End Islands; End-Kargland|End Barrens; Birken-Urwald|Old Growth Birch Forest; Kalte Tiefsee|Deep Cold Ocean; Vereiste Tiefsee|Deep Frozen Ocean; Lauwarme Tiefsee|Deep Lukewarm Ocean; Schwefelhöhlen|Sulfur Caves; Eishöhlen|Ice Caves; Rotlaubwald|Dappled Forest ||
    Die Leere|Leere|The Void|Void; Kiefern-Urtaiga|Alter Kiefernwald|Alte Kiefern-Taiga|Old Growth Pine Taiga; Fichten-Urtaiga|Alter Fichtenwald|Alte Fichten-Taiga|Old Growth Spruce Taiga; Zerzauste Geröllhügel|Windswept Gravelly Hills` },
  { kat: "Welt", text: "Nenne eine Struktur, die in der Welt generiert wird.", a: `
    Dorf|Village; Netherfestung|Nether Fortress; Wüstentempel|Wüstenpyramide|Desert Temple|Desert Pyramid; Dschungeltempel|Jungle Temple; Ozeanmonument|Ocean Monument; Festung|Stronghold ||
    Verlies|Dungeon; Verlassene Mine|Mine|Abandoned Mineshaft; Waldanwesen|Woodland Mansion; Iglu|Igloo; Schiffswrack|Shipwreck; Ruinenportal|Ruined Portal|Zerstörtes Portal|Portalruine; Bastionsruine|Bastion|Bastion Remnant; Endstadt|End City|Endsiedlung; Plündereraußenposten|Außenposten|Pillager Outpost ||
    Sumpfhütte|Hexenhütte|Swamp Hut|Witch Hut; Antike Stätte|Antike Stadt|Ancient City; Prüfungskammer|Trial Chambers|Prüfungskammern; Ozeanruine|Unterwasserruine|Ocean Ruins; Vergrabener Schatz|Buried Treasure; Pfadruinen|Trail Ruins ||
    Wüstenbrunnen|Desert Well; Fossil|Fossilien; Netherfossil|Nether Fossil; Endschiff|End Ship; Amethystgeode|Geode|Amethyst Geode; Spawner|Monsterspawner; Endinsel|End Island; Endportal|End Portal; Obsidianturm|Obsidian Pillar; Verlassenes Lager|Abandoned Camp|Lager ||
    Zombie-Dorf|Zombie Village; Endtransitportal|Endtor|End Gateway` },
  { kat: "Welt", text: "Nenne etwas, das man im Ozean findet (Mobs zählen nicht).", a: `
    Seetang|Kelp; Seegras|Seagrass; Korallen|Koralle|Coral; Schiffswrack|Shipwreck; Ozeanmonument|Ocean Monument ||
    Prismarin|Prismarine; Seelaterne|Meereslaterne|Sea Lantern; Schwamm|Sponge; Kies|Gravel; Sand; Ton|Clay; Wasser|Water; Meeresgurke|Seegurke|Sea Pickle; Eis|Ice; Ozeanruine|Unterwasserruine|Ocean Ruins; Vergrabener Schatz|Buried Treasure; Hirnkoralle|Brain Coral ||
    Blasenkoralle|Bubble Coral; Feuerkoralle|Fire Coral; Geweihkoralle|Horn Coral; Orgelkoralle|Röhrenkoralle|Tube Coral; Korallenfächer|Coral Fan; Korallenblock|Coral Block; Nasser Schwamm|Nassschwamm|Wet Sponge; Blaueis|Blaues Eis|Blue Ice ||
    Packeis|Packed Ice; Eisberg|Iceberg; Magmablock|Magma Block; Blasensäule|Bubble Column; Schatztruhe|Treasure Chest; Truhe|Chest; Dunkler Prismarin|Dunkles Prismarin|Dark Prismarine; Prismarinziegel|Prismarine Bricks; Herz des Meeres|Heart of the Sea; Schatzkarte|Treasure Map ||
    Abgestorbene Koralle|Tote Korallen|Dead Coral; Schildkrötenei|Turtle Egg; Lava; Höhle|Unterwasserhöhle|Underwater Cave; Schlucht|Ravine` },
  { kat: "Welt", text: "Nenne einen Block, der im Nether vorkommt.", a: `
    Netherrack|Netherstein; Seelensand|Soul Sand; Lava; Leuchtstein|Glowstone; Magmablock|Magma Block|Magma; Basalt ||
    Schwarzstein|Blackstone; Netherwarzenblock|Nether Wart Block; Wirrwarzenblock|Warped Wart Block; Seelenerde|Soul Soil; Knochenblock|Bone Block; Pilzlicht|Glutpilz|Shroomlight; Karmesin-Nezel|Karmesin-Nylium|Crimson Nylium; Wirr-Nezel|Wirr-Nylium|Warped Nylium; Karmesinstiel|Karmesinstamm|Crimson Stem; Wirrstiel|Wirrstamm|Warped Stem; Antiker Schrott|Antiker Schutt|Ancient Debris; Netherquarzerz|Nether Quartz Ore; Nethergolderz|Nether Gold Ore; Feuer|Fire ||
    Trauerranken|Weinende Ranken|Weeping Vines; Zwirbelranken|Zwirbelnde Ranken|Twisting Vines; Netherwarzen|Netherwarze|Nether Wart; Karmesinwurzeln|Crimson Roots; Wirrwurzeln|Warped Roots; Nethersprossen|Netherspross|Nether Sprouts; Karmesinpilz|Crimson Fungus; Wirrpilz|Warped Fungus; Netherziegel|Nether Bricks; Netherziegelzaun|Nether Brick Fence; Golddurchzogener Schwarzstein|Vergoldeter Schwarzstein|Gilded Blackstone; Polierter Schwarzstein|Polished Blackstone; Weinender Obsidian|Crying Obsidian; Goldblock|Block of Gold; Truhe|Chest; Obsidian ||
    Polierte Schwarzsteinziegel|Schwarzsteinziegel|Polished Blackstone Bricks; Gemeißelter polierter Schwarzstein|Chiseled Polished Blackstone; Seelenfeuer|Soul Fire; Spawner|Monsterspawner; Kies|Gravel; Netherportal|Nether Portal; Netherziegeltreppe|Nether Brick Stairs ||
    Rissige polierte Schwarzsteinziegel|Rissige Schwarzsteinziegel|Cracked Polished Blackstone Bricks` },
  { kat: "Welt", text: "Nenne etwas, das man im End findet (Mobs zählen nicht).", a: `
    Endstein|End Stone; Obsidian; Chorusfrucht|Chorus Fruit; Endstadt|End City; Endschiff|End Ship; Elytren|Elytra; Purpurblock|Purpur Block ||
    Chorusblüte|Chorusblume|Chorus Flower; Choruspflanze|Chorusstängel|Chorus Plant; Drachenei|Dragon Egg; Enderkristall|Endkristall|End Crystal; Endportal|End Portal; Endtransitportal|Endtor|End Gateway; Drachenkopf|Dragon Head; Shulkerschale|Shulker Shell; Endstab|End Rod; Purpursäule|Purpur Pillar; Purpurtreppe|Purpur Stairs; Obsidianturm|Obsidian Pillar; Eisengitter|Iron Bars; Braustand|Brauständer|Brewing Stand ||
    Purpurstufe|Purpurhalbplatte|Purpur Slab; Endsteinziegel|End Stone Bricks; Die Leere|Leere|Void; Rahmen|Item Frame; Fackel|Torch; Leiter|Ladder; Magenta Glas|Gefärbtes Glas|Stained Glass; Äußere Inseln|Outer End Islands; Drachenatem|Dragon's Breath; Grundgestein|Bedrock ||
    Hauptinsel|Main Island; Rückkehrportal|Exit Portal|Ausgangsportal ||
    Diamant|Diamond; Eisenbarren|Iron Ingot; Goldbarren|Gold Ingot; Smaragd|Emerald; Truhe|Chest; Eiserner Rossharnisch|Eisenpferderüstung|Iron Horse Armor` },
  { kat: "Welt", text: "Nenne einen Block, der in Höhlen vorkommt.", a: `
    Stein|Stone; Kies|Gravel; Lava; Wasser|Water; Tiefenschiefer|Deepslate; Spinnennetz|Cobweb ||
    Tuffstein|Tuff; Spitzer Tropfstein|Tropfstein|Dripstone|Pointed Dripstone; Moosblock|Moos|Moss Block; Amethyst; Ton|Lehm|Clay; Andesit|Andesite; Diorit|Diorite; Granit|Granite; Spawner|Monsterspawner; Fackel|Torch; Erde|Dirt; Steinkohle|Kohleerz|Kohle|Coal Ore; Eisenerz|Eisen|Iron Ore; Diamanterz|Diamant|Diamond Ore; Golderz|Gold|Gold Ore ||
    Kalzit|Calcite; Sporenblüte|Spore Blossom; Azalee|Azalea; Großes Tropfblatt|Big Dripleaf; Kleines Tropfblatt|Small Dripleaf; Hängende Wurzeln|Hanging Roots; Moosteppich|Moss Carpet; Höhlenranken|Leuchtbeerenranken|Cave Vines; Amethysthaufen|Amethystdruse|Amethyst Cluster; Sculk; Sculk-Sensor|Sculk Sensor; Sculk-Kreischer|Sculk-Schreier|Sculk Shrieker; Sculk-Katalysator|Sculk Catalyst; Schiene|Schienen|Rails; Truhe|Chest; Obsidian; Leuchtbeeren|Glühbeeren|Glow Berries; Redstone-Erz|Redstone Ore; Lapislazulierz|Lapis Lazuli Ore|Lapiserz; Kupfererz|Copper Ore; Smaragderz|Emerald Ore; Bruchstein|Cobblestone; Leuchtflechte|Glow Lichen; Magmablock|Magma Block; Holzbretter|Planks ||
    Wurzelerde|Rooted Dirt; Glatter Basalt|Smooth Basalt; Amethystknospenblock|Knospender Amethyst|Budding Amethyst; Amethystblock|Block of Amethyst; Sculk-Ader|Sculk Vein; Verstärkter Tiefenschiefer|Reinforced Deepslate; Blühende Azalee|Flowering Azalea; Schwefel|Sulfur; Zinnober|Cinnabar; Brucheis|Brittle Ice; Eiszapfen|Icicle; Eiskristall|Ice Crystal; Reaktiver Schwefel|Potent Sulfur ||
    Bemooster Bruchstein|Moosiger Bruchstein|Mossy Cobblestone; Tropfsteinblock|Dripstone Block` },
  { kat: "Welt", text: "Nenne etwas, das man in einem Dorf findet (Mobs zählen nicht).", a: `
    Haus|House; Brunnen|Well; Glocke|Bell; Bett|Bed; Werkbank|Crafting Table; Fackel|Torch ||
    Ofen|Furnace; Bücherregal|Bookshelf; Lagerfeuer|Campfire; Schmiede|Smithy|Schmiedehaus; Kirche|Church; Bibliothek|Library; Farm|Weizenfarm|Bauernhof; Strohballen|Heuballen|Hay Bale; Laterne|Lantern; Trampelpfad|Pfad|Weg|Grasweg|Dirt Path; Truhe|Chest; Weizen|Wheat; Zaun|Fence; Tür|Door ||
    Fass|Barrel; Amboss|Anvil; Schleifstein|Grindstone; Räucherofen|Rauchofen|Smoker; Schmelzofen|Hochofen|Blast Furnace; Kessel|Cauldron; Braustand|Brauständer|Brewing Stand; Webstuhl|Loom; Komposter|Composter; Kartentisch|Cartography Table; Bognertisch|Fletching Table; Lesepult|Pult|Lectern; Steinsäge|Steinschneider|Stonecutter; Schmiedetisch|Smithing Table; Karotte|Karotten|Carrot; Kartoffel|Kartoffeln|Potato; Rote Bete|Beetroot; Kürbis|Pumpkin; Melone|Melon; Bruchstein|Cobblestone; Holzbretter|Planks; Glas|Glass; Glasscheibe|Glass Pane; Teppich|Carpet; Blume|Flower|Blumen ||
    Metzgerei|Butcher Shop; Waffenschmiede|Weaponsmith; Rüstungsschmiede|Armorer|Panzermacher|Panzermacherhaus; Blumentopf|Flower Pot; Kaktus|Cactus; Zuckerrohr|Sugar Cane; Gerberei|Tannery; Kartografenhaus|Cartographer House; Wasser|Water; Lava ||
    Obsidian; Diamant|Diamond; Sattel|Saddle` },
  { kat: "Welt", text: "Nenne eine Pflanze, die man anbauen kann.", a: `
    Weizen|Wheat; Karotte|Karotten|Carrot; Kartoffel|Kartoffeln|Potato; Kürbis|Pumpkin; Melone|Melon; Zuckerrohr|Sugar Cane ||
    Rote Bete|Beetroot; Kaktus|Cactus; Bambus|Bamboo; Kakaobohnen|Kakao|Cocoa Beans; Netherwarzen|Netherwarze|Nether Wart; Süßbeeren|Sweet Berries; Seetang|Kelp; Pilz|Pilze|Mushroom; Baumsetzling|Setzling|Sapling; Baum|Tree|Bäume ||
    Leuchtbeeren|Glühbeeren|Glow Berries; Chorusblüte|Chorusblume|Chorus Flower; Fackellilie|Fackelblume|Torchflower; Kannenpflanze|Krugpflanze|Pitcher Plant; Wirrpilz|Warped Fungus; Karmesinpilz|Crimson Fungus; Trauerranken|Weinende Ranken|Weeping Vines; Zwirbelranken|Zwirbelnde Ranken|Twisting Vines; Seegras|Seagrass; Azalee|Azalea; Tropfblatt|Dripleaf; Meeresgurke|Seegurke|Sea Pickle; Seerosenblatt|Lily Pad|Lilienblatt; Blume|Flower|Blumen ||
    Kürbiskerne|Pumpkin Seeds; Melonenkerne|Melon Seeds; Weizenkörner|Weizensamen|Wheat Seeds|Samen; Rote-Bete-Samen|Beetroot Seeds; Mangroven-Keimling|Mangroven-Setzling|Mangrove Propagule; Ranken|Efeu|Vines; Kleines Tropfblatt|Small Dripleaf; Großes Tropfblatt|Big Dripleaf; Moosblock|Moss Block|Moos ||
    Fackelliliensamen|Fackelblumensamen|Torchflower Seeds; Kannenpflanzenkapsel|Krugpflanzenkapsel|Pitcher Pod; Kaktusblüte|Cactus Flower` },
  { kat: "Welt", text: "Nenne etwas, das man in generierten Truhen finden kann.", a: `
    Eisenbarren|Iron Ingot; Goldbarren|Gold Ingot; Diamant|Diamond; Brot|Bread; Apfel|Apple; Smaragd|Emerald ||
    Knochen|Bone; Faden|String; Schwarzpulver|Schießpulver|Gunpowder; Sattel|Saddle; Verzaubertes Buch|Enchanted Book; Goldener Apfel|Golden Apple; Namensschild|Name Tag; Lapislazuli|Lapis Lazuli; Redstone-Staub|Redstone; Kohle|Coal; Obsidian; Enderperle|Ender Pearl; Weizen|Wheat; Leder|Leather; Buch|Book; Bogen|Bow; Armbrust|Crossbow ||
    Eiserner Rossharnisch|Eisenpferderüstung|Iron Horse Armor; Goldener Rossharnisch|Goldpferderüstung|Golden Horse Armor; Diamantener Rossharnisch|Diamantpferderüstung|Diamond Horse Armor; Eimer|Bucket; Spinnenauge|Spider Eye; Leine|Lead; Kompass|Compass; Karte|Map|Leere Karte|Schatzkarte; Rote-Bete-Samen|Beetroot Seeds|Rote Bete; Kürbiskerne|Pumpkin Seeds; Melonenkerne|Melon Seeds; Weizenkörner|Weizensamen|Wheat Seeds; Verrottetes Fleisch|Faules Fleisch|Rotten Flesh; Knochenmehl|Bone Meal; Schallplatte|Musikplatte|Music Disc; Goldklumpen|Gold Nugget; Eisenklumpen|Iron Nugget; Papier|Paper; Feder|Feather; Bündel|Bundle; Kartoffel|Potato; Karotte|Carrot; Uhr|Clock; Schere|Shears; Feuerzeug|Flint and Steel; Trank|Potion; Eisenblock|Block of Iron; Goldblock|Block of Gold; TNT; Stock|Stick; Fackel|Torch; Feuerstein|Flint; Pfeil|Arrow; Diamantschwert|Diamond Sword; Diamantaxt|Diamond Axe; Diamantspitzhacke|Diamond Pickaxe; Eisenschwert|Iron Sword; Eisenhelm|Iron Helmet; Eisenharnisch|Eisenbrustplatte|Iron Chestplate; Goldene Karotte|Golden Carrot ||
    Schmiedevorlage|Smithing Template; Netheritbarren|Netherite Ingot; Netheritplatten|Netheritschrott|Netherite Scrap; Verzauberter goldener Apfel|Enchanted Golden Apple; Herz des Meeres|Heart of the Sea; Fernrohr|Spyglass; Antiker Schrott|Ancient Debris; Golddurchzogener Schwarzstein|Gilded Blackstone; Weinender Obsidian|Crying Obsidian; Echoscherbe|Echo Shard; Leitstein|Lodestone; Bockshorn|Ziegenhorn|Goat Horn; Spektralpfeil|Spectral Arrow; Getränkter Pfeil|Tipped Arrow; Diamantblock|Block of Diamond; Smaragdblock|Block of Emerald; Speer|Spear; Nautiluspanzer|Nautilus Armor; Prüfungsschlüssel|Trial Key; Unheilvolle Flasche|Ominous Bottle; Windkugel|Wind Charge; Seltsame Suppe|Suspicious Stew; Netherwarzen|Nether Wart; Magmacreme|Magma Cream ||
    Rüstungsbesatz-Vorlage|Armor Trim Template; Plattenbruchstück|Disc Fragment; Strohbett|Straw Bed; Kissen|Cushion; Harzklumpen|Resin Clump` },
  { kat: "Welt", text: "Nenne einen natürlichen Block, auf dem man in der Oberwelt läuft.", a: `
    Grasblock|Gras|Grass Block; Erde|Dirt; Sand; Stein|Stone; Schnee|Snow; Kies|Gravel ||
    Roter Sand|Red Sand; Myzel|Mycelium; Podsol|Podzol; Ton|Clay; Sandstein|Sandstone; Keramik|Terrakotta|Terracotta; Eis|Ice; Pulverschnee|Powder Snow; Moosblock|Moos|Moss Block; Grobe Erde|Coarse Dirt; Granit|Granite; Diorit|Diorite; Andesit|Andesite; Schlamm|Mud ||
    Packeis|Packed Ice; Wurzelerde|Rooted Dirt; Tuffstein|Tuff; Obsidian; Grundgestein|Bedrock; Blaueis|Blaues Eis|Blue Ice; Kalzit|Calcite; Tiefenschiefer|Deepslate; Magmablock|Magma Block; Roter Sandstein|Red Sandstone; Schneeblock|Snow Block; Blassmoosblock|Pale Moss Block; Laub|Blätter|Leaves ||
    Orange Keramik|Orangefarbene Terrakotta|Orange Terracotta; Gelbe Keramik|Gelbe Terrakotta|Yellow Terracotta; Braune Keramik|Braune Terrakotta|Brown Terracotta; Rote Keramik|Rote Terrakotta|Red Terracotta; Weiße Keramik|Weiße Terrakotta|White Terracotta; Hellgraue Keramik|Hellgraue Terrakotta|Light Gray Terracotta ||
    Mangrovenwurzeln|Mangrove Roots; Schlammige Mangrovenwurzeln|Muddy Mangrove Roots` },

  /* ================= TECHNIK & COMMUNITY ================= */
  { kat: "Technik", text: "Nenne eine Redstone-Komponente.", a: `
    Redstone-Staub|Redstone Dust|Redstone; Kolben|Piston; Hebel|Lever; Redstone-Fackel|Redstone Torch; Trichter|Hopper ||
    Redstone-Verstärker|Repeater|Verstärker; Redstone-Komparator|Comparator|Komparator; Beobachter|Observer; Werfer|Dispenser; Spender|Dropper; Klebriger Kolben|Sticky Piston; Druckplatte|Pressure Plate; Knopf|Button; Redstone-Block|Redstone Block; Redstone-Lampe|Redstone Lamp ||
    Notenblock|Note Block; Stolperdraht|Tripwire; Haken|Stolperdrahthaken|Tripwire Hook; Tageslichtsensor|Daylight Detector; Zielblock|Target Block; Antriebsschiene|Powered Rail; Aktivierungsschiene|Activator Rail; Sensorschiene|Detector Rail; TNT; Befehlsblock|Command Block; Schleimblock|Slime Block; Honigblock|Honey Block; Blitzableiter|Lightning Rod ||
    Falltür|Trapdoor; Tür|Door; Zauntor|Fence Gate; Sculk-Sensor|Sculk Sensor; Kalibrierter Sculk-Sensor|Calibrated Sculk Sensor; Lesepult|Lectern; Werker|Crafter|Autocrafter; Plattenspieler|Jukebox; Sculk-Kreischer|Sculk-Schreier|Sculk Shrieker; Glocke|Bell; Wägeplatte|Feinwägeplatte|Grobwägeplatte|Gewichtete Druckplatte|Weighted Pressure Plate; Kupferleuchte|Copper Bulb; Schiene|Rail; Holzdruckplatte|Wooden Pressure Plate; Steindruckplatte|Stone Pressure Plate; Steinknopf|Stone Button; Holzknopf|Wooden Button ||
    Redstone-Truhe|Trapped Chest; Gearbeitetes Bücherregal|Gemeißeltes Bücherregal|Chiseled Bookshelf; Eisentür|Iron Door; Regal|Shelf|Holzregal` },

  { kat: "Technik", text: "Nenne einen Befehl (Chat-Befehl mit /).", a: `
    /give|give; /tp|tp|teleport; /gamemode|gamemode; /time|time; /kill|kill; /summon|summon ||
    /weather|weather; /setblock|setblock; /fill|fill; /effect|effect; /clear|clear; /difficulty|difficulty; /gamerule|gamerule; /seed|seed; /enchant|enchant; /xp|xp|experience|/experience; /op|op; /locate|locate ||
    /execute|execute; /clone|clone; /say|say; /tell|tell|msg|/msg|/w; /kick|kick; /ban|ban; /stop|stop; /whitelist|whitelist; /spawnpoint|spawnpoint; /setworldspawn|setworldspawn; /scoreboard|scoreboard; /title|title; /particle|particle; /playsound|playsound; /data|data; /function|function; /tag|tag; /help|help ||
    /deop|deop; /pardon|pardon; /ban-ip|ban-ip; /pardon-ip|pardon-ip; /banlist|banlist; /list|list; /me|me; /advancement|advancement; /attribute|attribute; /bossbar|bossbar; /datapack|datapack; /defaultgamemode|defaultgamemode; /forceload|forceload; /item|item; /loot|loot; /place|place; /recipe|recipe; /reload|reload; /return|return; /ride|ride; /schedule|schedule; /spectate|spectate; /spreadplayers|spreadplayers; /stopsound|stopsound; /team|team; /teammsg|teammsg|tm|/tm; /tellraw|tellraw; /trigger|trigger; /worldborder|worldborder; /damage|damage; /fillbiome|fillbiome; /publish|publish; /save-all|save-all; /save-on|save-on; /save-off|save-off; /debug|debug; /perf|perf; /jfr|jfr; /setidletimeout|setidletimeout; /random|random; /tick|tick; /transfer|transfer; /dialog|dialog; /rotate|rotate; /test|test; /version|version; /waypoint|waypoint; /stopwatch|stopwatch; /swing|swing; /fetchprofile|fetchprofile ||
    /replaceitem|replaceitem; /testfor|testfor; /toggledownfall|toggledownfall; /achievement|achievement` },

  { kat: "Technik", text: "Nenne eine Gamerule.", a: `
    keep_inventory|keepInventory|Inventar behalten; mob_griefing|mobGriefing; advance_time|doDaylightCycle; spawn_mobs|doMobSpawning; advance_weather|doWeatherCycle ||
    random_tick_speed|randomTickSpeed; fire_spread_radius_around_player|doFireTick; command_block_output|commandBlockOutput; natural_health_regeneration|naturalRegeneration; spawn_phantoms|doInsomnia; show_advancement_messages|announceAdvancements; players_sleeping_percentage|playersSleepingPercentage; immediate_respawn|doImmediateRespawn; show_death_messages|showDeathMessages; send_command_feedback|sendCommandFeedback ||
    respawn_radius|spawnRadius; fall_damage|fallDamage; fire_damage|fireDamage; drowning_damage|drowningDamage; freeze_damage|freezeDamage; entity_drops|doEntityDrops; block_drops|doTileDrops; mob_drops|doMobLoot; max_entity_cramming|maxEntityCramming; limited_crafting|doLimitedCrafting; log_admin_commands|logAdminCommands; reduced_debug_info|reducedDebugInfo; raids|disableRaids; spawn_patrols|doPatrolSpawning; spawn_wandering_traders|doTraderSpawning; spawn_wardens|doWardenSpawning ||
    universal_anger|universalAnger; forgive_dead_players|forgiveDeadPlayers; spectators_generate_chunks|spectatorsGenerateChunks; elytra_movement_check|disableElytraMovementCheck; player_movement_check|disablePlayerMovementCheck; max_command_sequence_length|maxCommandChainLength; max_block_modifications|commandModificationBlockLimit; max_command_forks|maxCommandForkCount; block_explosion_drop_decay|blockExplosionDropDecay; mob_explosion_drop_decay|mobExplosionDropDecay; tnt_explosion_drop_decay|tntExplosionDropDecay; max_snow_accumulation_height|snowAccumulationHeight; water_source_conversion|waterSourceConversion; lava_source_conversion|lavaSourceConversion; global_sound_events|globalSoundEvents; players_nether_portal_default_delay|playersNetherPortalDefaultDelay|playersNetherPortalDelay; pvp; tnt_explodes|tntExplodes; spread_vines|doVinesSpread; projectiles_can_break_blocks|projectilesCanBreakBlocks; ender_pearls_vanish_on_death|enderPearlsVanishOnDeath ||
    locator_bar|locatorBar; players_nether_portal_creative_delay|playersNetherPortalCreativeDelay; command_blocks_work|commandBlocksEnabled; spawner_blocks_work|spawnerBlocksEnabled; allow_entering_nether_using_portals|allowEnteringNetherUsingPortals` },

  { kat: "Technik", text: "Nenne eine Art von Farm, die man in Minecraft bauen kann.", a: `
    Eisenfarm|Iron Farm; XP-Farm|Erfahrungsfarm|XP Farm; Mobfarm|Mob Farm; Weizenfarm|Wheat Farm; Zuckerrohrfarm|Sugar Cane Farm ||
    Kürbisfarm|Pumpkin Farm; Melonenfarm|Melon Farm; Kaktusfarm|Cactus Farm; Bambusfarm|Bamboo Farm; Hühnerfarm|Chicken Farm; Schafsfarm|Wollfarm|Sheep Farm; Kuhfarm|Cow Farm; Goldfarm|Gold Farm; Creeperfarm|Creeper Farm; Kartoffelfarm|Potato Farm ||
    Karottenfarm|Carrot Farm; Hexenfarm|Witch Farm; Endermanfarm|Enderman Farm; Skelettfarm|Skeleton Farm; Zombiefarm|Zombie Farm; Schleimfarm|Slime Farm; Kelpfarm|Kelp Farm|Seetangfarm; Honigfarm|Honey Farm; Netherwarzenfarm|Nether Wart Farm; Wither-Skelett-Farm|Wither Skeleton Farm; Beerenfarm|Sweet Berry Farm; Tropfsteinfarm|Dripstone Farm; Kakaofarm|Cocoa Farm; Obsidianfarm|Obsidian Farm; Raidfarm|Raid Farm; Guardianfarm|Guardian Farm; Tintenfischfarm|Squid Farm; Spinnenfarm|Spider Farm ||
    Baumfarm|Tree Farm; Schwarzpulverfarm|Gunpowder Farm; Lohenfarm|Blaze Farm; Piglin-Handelsfarm|Piglin Bartering Farm; Axolotlfarm|Axolotl Farm; Leuchtbeerenfarm|Glow Berry Farm; Chorusfruchtfarm|Chorus Fruit Farm; Pilzfarm|Mushroom Farm; Schwammfarm|Sponge Farm; Ertrunkenenfarm|Drowned Farm; Plündererfarm|Pillager Farm; Eierfarm|Egg Farm; Sandfarm|Sand Farm; Fischfarm|Fish Farm; Dreizackfarm|Trident Farm; Dorfbewohnerzucht|Villager Breeder|Villagerzucht ||
    Ghastfarm|Ghast Farm; Shulkerfarm|Shulker Farm; Böenfarm|Breeze Farm; Froschlichtfarm|Froglight Farm` },

  { kat: "Technik", text: "Nenne einen Begriff aus der Technik-Szene von Minecraft (Redstone-Bauten, Farmen, Tricks).", a: `
    Mob-Grinder|Mob Grinder; TNT-Kanone|TNT Cannon; Item-Sorter|Item Sorter|Sortieranlage; Flying Machine|Flugmaschine; Piston-Tür|Piston Door ||
    Zero-Tick|Zero Tick; Redstone-Uhr|Redstone Clock|Clock|Taktgeber; Hopper-Clock|Hopper Clock; Observer-Clock|Observer Clock; Chunkloader|Chunk Loader; Duper|Dupe-Maschine; Lag Machine|Lagmaschine; Auto-Smelter|Auto Smelter ||
    Item-Aufzug|Item Elevator; Wasseraufzug|Bubble Column Elevator; Redstone-Computer|Redstone Computer; ALU; RAM|Redstone-Speicher; Flip-Flop|T-Flip-Flop|T Flip Flop; RS-Latch|RS-NOR-Latch|RS Latch; Pulsverlängerer|Pulse Extender; Pulsbegrenzer|Pulse Limiter; BUD|Block Update Detector; Quasi-Konnektivität|Quasi Connectivity; AFK-Farm|AFK Farm; Burnout|Torch Burnout ||
    UND-Gatter|AND Gate; ODER-Gatter|OR Gate; NICHT-Gatter|NOT Gate; XOR-Gatter|XOR Gate; NAND-Gatter|NAND Gate; NOR-Gatter|NOR Gate; Multiplexer; Binärzähler|Binary Counter; Doppelkolben-Extender|Double Piston Extender; Mobfalle|Mob Trap; Spawner-Farm|Spawner Farm; TNT-Duper|TNT Duper; Sandduper|Sand Duper; Slime-Chunk|Slime Chunk; Tür 3x3|3x3 Piston Door ||
    Update-Suppressor|Update Suppression; Schienen-Duper|Rail Duper; Bedrock-Breaker|Bedrock Breaker` },

  { kat: "Technik", text: "Nenne eine Plattform, auf der man Minecraft spielen kann.", a: `
    PC|Windows; Xbox; PlayStation; Nintendo Switch|Switch; Android; iOS|iPhone ||
    Handy|Smartphone|Mobile|Tablet; Mac|macOS; Linux; PS4|PlayStation 4; PS5|PlayStation 5; Xbox One; Xbox Series X|Xbox Series S|Xbox Series; Xbox 360; PS3|PlayStation 3; Wii U ||
    Nintendo Switch 2|Switch 2; Nintendo 3DS|3DS|New Nintendo 3DS; PS Vita|PlayStation Vita|Vita; Fire OS|Amazon Fire|Fire Tablet; Apple TV|tvOS; Raspberry Pi; Oculus Rift|Rift; Gear VR|Samsung Gear VR ||
    Chromebook; Fire TV; Windows Phone; iPad|iPadOS; Windows 10 Mobile ||
    PS VR|PlayStation VR; Windows Mixed Reality; Webbrowser|Browser` },

  { kat: "Technik", text: "Nenne eine bekannte Minecraft-Mod.", a: `
    Optifine; Forge|Minecraft Forge; Fabric; Sodium; Create ||
    Iris|Iris Shaders; JEI|Just Enough Items; Biomes O' Plenty|Biomes O Plenty; Tinkers' Construct|Tinkers Construct; Thaumcraft; IndustrialCraft|IndustrialCraft 2; Applied Energistics|AE2; Mekanism; Twilight Forest; JourneyMap; Pixelmon ||
    Replay Mod|ReplayMod; Xaero's Minimap|Xaeros Minimap; Farmer's Delight|Farmers Delight; Waila|Hwyla|Jade; Lithium; Thermal Expansion; BuildCraft|Buildcraft; Galacticraft; Immersive Engineering; Botania; Ender IO|EnderIO; Mo' Creatures|Mo Creatures; Not Enough Items|NEI; WorldEdit; Origins; Alex's Mobs; Ars Nouveau; Litematica; Carpet Mod|Carpet; Cobblemon; MineColonies; Simple Voice Chat; Pam's HarvestCraft|HarvestCraft ||
    Railcraft; Chisel; Waystones; Iron Chests; Lucky Block; Flan's Mod; Millénaire|Millenaire; Project Red|ProjectRed; RFTools; Tough as Nails; Mowzie's Mobs; Rei's Minimap; Dynamic Lights|LambDynamicLights; Mod Menu|ModMenu; Fabric API; Architectury; Better Combat; Sophisticated Backpacks; Quark; Distant Horizons; Embeddium; Starlight; Phosphor; VoxelMap; Inventory Tweaks ||
    Aether|The Aether; Equivalent Exchange; RedPower; Mystcraft; Better Than Wolves` },

  
  
  
  { kat: "Community", text: "Nenne ein benanntes Minecraft-Update.", a: `
    Nether Update|Nether-Update; Caves & Cliffs|Caves and Cliffs|Höhlen und Felsen; Wild Update|The Wild Update; Tricky Trials; Village & Pillage|Village and Pillage; Combat Update; Update Aquatic|Aquatic Update ||
    Trails & Tales|Trails and Tales; Buzzy Bees; Adventure Update; Exploration Update; Redstone Update ||
    World of Color; Horse Update; Bountiful Update; Frostburn Update; Update that Changed the World|Changed the World; Pretty Scary Update; Bundles of Bravery; Copper Age|The Copper Age ||
    Garden Awakens|The Garden Awakens; Spring to Life; Chase the Skies; Caves & Cliffs Part II|Caves and Cliffs Part 2; Tiny Takeover; Chaos Cubed; Wilderness Bound; Deep Freeze; Armored Paws ||
    Mounts of Mayhem; Better Together Update` },

  { kat: "Community", text: "Nenne ein Server-Minigame.", a: `
    BedWars|Bed Wars; SkyWars|Sky Wars; Hunger Games|Survival Games; Build Battle|Bauwettbewerb; Spleef ||
    Murder Mystery|Murder; Capture the Flag|CTF; TNT Run|TNT-Rennen; Parkour|Jump and Run; Duels|Duelle; Skyblock|SkyBlock; UHC|Ultra Hardcore; KitPvP|Kit PvP; Prison|Gefängnis; Factions; The Bridge|Bridges ||
    Cops and Crims|CopsNCrims; Paintball; Quake|Quakecraft; Dropper; Mega Walls|Walls; Hide and Seek|Verstecken; Prop Hunt|Prophunt; Death Run; Tower Wars; Speed UHC; Warlords; Blitz Survival Games|Blitz SG; Smash Heroes; Arcade Games; Zombies|Zombie Survival; Wizards ||
    Lucky Block Wars|Lucky Blocks; Sumo; Boxing; The Pit|Pit; TNT Tag; Gladiators; Bootrennen|Boat Racing; Elytra Racing; Pixel Painters|Pixel Painter; Guess the Build; Tower Defense; King of the Hill; Infection; Party Games; Throw Out; Dragon Wars; Blocking Dead ||
    Cake Wars|CakeWars; Wool Wars|WoolWars; Hole in the Wall; Farm Hunt; Ender Spleef; Galaxy Wars; Hypixel Says` },

  { kat: "Community", text: "Nenne einen bekannten Minecraft-Server oder ein Servernetzwerk.", a: `
    Hypixel; GommeHD|Gomme|GommeHD.net; Mineplex; CubeCraft; 2b2t ||
    The Hive|Hive; Lifeboat; Timolia; GrieferGames; Wynncraft; Hermitcraft; Dream SMP; Donut SMP|DonutSMP; Minehut ||
    ManaCube; PvPWars; Mineville; Complex Gaming|ComplexGaming; Minecraft Realms|Realms; Funcraft; Minemen Club ||
    Lifesteal SMP; Empires SMP; QSMP; Herobrine.org; Epicube; Mineland; MCCentral|MC Central; Minesaga ||
    0b0t; Constantiam` },

  { kat: "Community", text: "Nenne einen bekannten Minecraft-YouTuber oder -Streamer.", a: `
    Dream; Paluten; Gronkh; GommeHD; DanTDM ||
    Dner; Unge; PewDiePie; Stampy|StampyLongNose; CaptainSparklez; TommyInnit; Skeppy; Sapnap; GeorgeNotFound|George; BadBoyHalo; Ranboo ||
    Wilbur Soot; Tubbo; Philza|Ph1LzA; Schlatt|Jschlatt; Grian; Mumbo Jumbo; Etho|EthosLab; Xisuma; Zombey|ZombeyHD; Rewinside; Sarazar; HandOfBlood; Quackity; SSundee; Aphmau ||
    ilmango; Smallishbeans; Fundy; Nihachu; Preston; PopularMMOs; LDShadowLady; Maudado; Bastighg; Cubfan135; Tango Tek; Impulse SV; BdoubleO100; PearlescentMoon|Pearl ||
    Iskall85; Keralis; Docm77` },

  { kat: "Community", text: "Nenne einen Begriff aus der Minecraft-Community-Sprache.", a: `
    Noob; Griefing|Griefer; Seed; Dirt-Haus|Dirt House; Noob-Hütte|Noob Hut ||
    Speedrun; Hardcore; Mining|Minen; PvP; Parkour; Clutch; Spawnkill|Spawn Camping; Spawnen|Spawn; Dupen|Dupe; Cheater ||
    God Bridge|Godbridge; Ninja Bridge|Ninja Bridging; Strip Mining|Stripmining; Branch Mining|Branchmining; X-Ray|Xray; Fly Hack|Flyhack; Trollen|Trolling; Water Clutch|MLG|Wasser-Clutch; Pillaring|Pillar Up; Towern|Towering; AFK; Whitelist ||
    Critical|Crit; W-Tap|W Tap; Block Hitting|Blockhit; Jitter Clicking|Jitterclick; Butterfly Clicking; Drag Clicking; CPS|Clicks per second; Aim-Assist|Aimbot; Reach; KillAura; Autoclicker|Auto Clicker; Anticheat; Hacker; Pay to Win|P2W; Cracked; Premium-Account|Premium; Slime Chunk; Spawn Chunks ||
    Rubberbanding|Rubberband; Desync; Hit Select; Hitreg` },

  
  { kat: "Community", text: "Nenne einen Begriff aus dem Minecraft-Speedrunning.", a: `
    Any%; RSG|Random Seed Glitchless; SSG|Set Seed Glitchless; Glitchless; Reset ||
    Blind Travel|Blind; Piglin-Handel|Bartering|Barter; Bastion; Ruined Portal; Stronghold; Dragon Perch|Perch; Bed Bombing|Bed Bomb; Split; Pace; Personal Best|PB ||
    World Record|WR; Triangulation|Triangulieren; Lava Pool; Zero Cycling|Zero Cycle; Mapless; End Entry; IGT|In-Game-Time; RTA|Real Time Attack; All Advancements|AA; Fast Reset; Leaderboard; MCSR Ranked ||
    Lava Casting; Boat Clip; Sub 10|Sub-10; Buried Treasure; Boat Eye ||
    Pie Chart|Piechart` },

  
  
  { kat: "Community", text: "Nenne ein offizielles Minecraft-Spiel oder eine Edition.", a: `
    Java Edition|Java; Bedrock Edition|Bedrock; Minecraft Dungeons|Dungeons; Minecraft Story Mode|Story Mode; Minecraft Legends|Legends; Minecraft Education Edition|Education Edition|Education ||
    Pocket Edition|PE; Minecraft Earth|Earth; Classic|Minecraft Classic; Console Edition|Konsolen-Edition; Windows 10 Edition|Windows Edition; Beta|Minecraft Beta; Alpha|Minecraft Alpha; Xbox 360 Edition; PlayStation 4 Edition|PS4 Edition; Nintendo Switch Edition|Switch Edition ||
    Wii U Edition; PlayStation 3 Edition|PS3 Edition; PlayStation Vita Edition|Vita Edition; New Nintendo 3DS Edition|3DS Edition; Raspberry Pi Edition|Pi Edition; Xbox One Edition; Minecraft Dungeons Arcade; China Edition|Netease Edition; Demo|Demo-Version|Trial ||
    Pre-Classic|Preclassic; Infdev; Indev; Story Mode Season Two|Story Mode Staffel 2; Gear VR Edition; Fire TV Edition; Apple TV Edition; Bedrock Preview|Preview; Snapshot; Combat Test ||
    RubyDung; Cave Game; Xperia Play Edition` },
];
