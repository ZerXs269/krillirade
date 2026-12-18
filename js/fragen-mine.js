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
    Enderman; Hexe|Witch; Lohe|Blaze; Ghast; Schleim|Slime; Phantom; Wither; Enderdrache|Ender Dragon; Warden; Plünderer|Pillager ||
    Ertrunkener|Drowned; Wüstenzombie|Husk; Eiswanderer|Stray; Wither-Skelett|Wither Skeleton; Lavaschleim|Magma Cube|Magmawürfel; Höhlenspinne|Cave Spider; Silberfischchen|Silverfish; Endermite; Wächter|Guardian; Ältester Wächter|Elder Guardian; Shulker; Verwüster|Ravager; Magier|Evoker; Diener|Vindicator; Plagegeist|Vex; Piglin-Brutalo|Piglin Brute; Zoglin; Hoglin ||
    Illusionist|Illusioner; Zombifizierter Piglin|Zombified Piglin|Zombie Pigman|Schweinezombie; Zombiedorfbewohner|Zombie Villager; Morast|Bogged; Windböe|Breeze|Brise; Knarrer|Creaking|Knarzer; Piglin ||
    Killerhase|Killer Bunny; Spinnenreiter|Spider Jockey; Hühnerreiter|Chicken Jockey; Riese|Giant; Skelettreiter|Skeleton Horseman` },

  { kat: "Mobs", text: "Nenne einen friedlichen Mob.", a: `
    Schwein|Pig; Kuh|Cow; Schaf|Sheep; Huhn|Chicken; Pferd|Horse ||
    Dorfbewohner|Villager; Katze|Cat; Kaninchen|Rabbit; Esel|Donkey; Papagei|Parrot; Fledermaus|Bat; Axolotl; Lama|Llama; Pilzkuh|Mooshroom; Fuchs|Fox; Panda ||
    Maultier|Mule; Ozelot|Ocelot; Frosch|Frog; Schildkröte|Turtle; Kamel|Camel; Tintenfisch|Squid; Kabeljau|Cod; Lachs|Salmon; Tropenfisch|Tropical Fish; Schnüffler|Sniffer; Kugelfisch|Pufferfish; Fahrender Händler|Wandering Trader; Schneegolem|Snow Golem; Glühtintenfisch|Glow Squid; Allay|Hilfsgeist; Schreiter|Strider; Ziege|Goat; Delfin|Dolphin ||
    Kaulquappe|Tadpole; Gürteltier|Armadillo; Happy Ghast|Glücklicher Ghast; Kupfergolem|Copper Golem; Nautilus ||
    Skelettpferd|Skeleton Horse; Zombiepferd|Zombie Horse; Händlerlama|Trader Llama` },

  { kat: "Mobs", text: "Nenne einen Mob, der auf zwei Beinen läuft.", a: `
    Zombie; Skelett|Skeleton; Enderman; Dorfbewohner|Villager ||
    Hexe|Witch; Piglin; Plünderer|Pillager; Wüstenzombie|Husk; Eisengolem|Iron Golem; Ertrunkener|Drowned; Wither-Skelett|Wither Skeleton; Zombifizierter Piglin|Zombified Piglin|Zombie Pigman|Schweinezombie; Huhn|Chicken ||
    Magier|Evoker; Diener|Vindicator; Illusionist|Illusioner; Eiswanderer|Stray; Fahrender Händler|Wandering Trader; Zombiedorfbewohner|Zombie Villager; Piglin-Brutalo|Piglin Brute; Warden; Papagei|Parrot ||
    Kupfergolem|Copper Golem; Morast|Bogged; Knarrer|Creaking|Knarzer ||
    Hühnerreiter|Chicken Jockey; Riese|Giant` },

  { kat: "Mobs", text: "Nenne einen Mob, der auf vier Beinen läuft.", a: `
    Schwein|Pig; Kuh|Cow; Schaf|Sheep; Pferd|Horse; Wolf; Katze|Cat ||
    Esel|Donkey; Maultier|Mule; Lama|Llama; Fuchs|Fox; Kaninchen|Rabbit; Panda; Eisbär|Polar Bear; Pilzkuh|Mooshroom; Ziege|Goat; Creeper ||
    Ozelot|Ocelot; Kamel|Camel; Hoglin; Zoglin; Verwüster|Ravager; Gürteltier|Armadillo; Axolotl; Frosch|Frog; Schnüffler|Sniffer; Schreiter|Strider ||
    Schildkröte|Turtle; Skelettpferd|Skeleton Horse; Zombiepferd|Zombie Horse ||
    Händlerlama|Trader Llama; Killerhase|Killer Bunny` },

  { kat: "Mobs", text: "Nenne einen Mob, der auch in der echten Tierwelt existiert.", a: `
    Schwein|Pig; Kuh|Cow; Schaf|Sheep; Huhn|Chicken; Pferd|Horse; Wolf; Katze|Cat ||
    Kaninchen|Rabbit; Papagei|Parrot; Fuchs|Fox; Panda; Eisbär|Polar Bear; Esel|Donkey; Spinne|Spider; Fledermaus|Bat; Biene|Bee; Lama|Llama ||
    Kabeljau|Cod; Lachs|Salmon; Tropenfisch|Tropical Fish; Kugelfisch|Pufferfish; Tintenfisch|Squid; Delfin|Dolphin; Schildkröte|Turtle; Ziege|Goat; Maultier|Mule; Ozelot|Ocelot; Frosch|Frog; Axolotl; Kamel|Camel; Gürteltier|Armadillo ||
    Kaulquappe|Tadpole; Nautilus ||
    Silberfischchen|Silverfish` },

  { kat: "Mobs", text: "Nenne einen Mob, den man züchten kann.", a: `
    Schwein|Pig; Kuh|Cow; Schaf|Sheep; Huhn|Chicken; Pferd|Horse ||
    Wolf; Katze|Cat; Kaninchen|Rabbit; Esel|Donkey; Lama|Llama; Fuchs|Fox; Panda; Biene|Bee ||
    Axolotl; Schildkröte|Turtle; Frosch|Frog; Dorfbewohner|Villager; Ozelot|Ocelot ||
    Ziege|Goat; Kamel|Camel; Pilzkuh|Mooshroom; Gürteltier|Armadillo ||
    Hoglin; Schreiter|Strider; Schnüffler|Sniffer` },

  { kat: "Blöcke", text: "Nenne ein Erz.", a: `
    Eisenerz|Eisen|Iron|Iron Ore|Tiefenschiefer-Eisenerz|Deepslate Iron Ore; Diamanterz|Diamant|Diamond|Diamond Ore|Tiefenschiefer-Diamanterz|Deepslate Diamond Ore; Golderz|Gold|Gold Ore|Tiefenschiefer-Golderz|Deepslate Gold Ore; Kohleerz|Kohle|Coal|Coal Ore|Tiefenschiefer-Kohleerz|Deepslate Coal Ore ||
    Redstone-Erz|Redstone|Redstone Ore|Tiefenschiefer-Redstone-Erz|Deepslate Redstone Ore; Lapislazuli-Erz|Lapiserz|Lapis|Lapislazuli|Lapis Lazuli|Lapis Lazuli Ore|Tiefenschiefer-Lapislazuli-Erz|Deepslate Lapis Lazuli Ore; Smaragderz|Smaragd|Emerald|Emerald Ore|Tiefenschiefer-Smaragderz|Deepslate Emerald Ore ||
    Kupfererz|Kupfer|Copper|Copper Ore|Tiefenschiefer-Kupfererz|Deepslate Copper Ore; Netherquarzerz|Netherquarz|Nether Quartz Ore|Nether Quartz|Quarz|Quartz ||
    Nethergolderz|Nethergold|Nether Gold Ore ||
    Antiker Schrott|Ancient Debris` },

  { kat: "Blöcke", text: "Nenne einen Stein- oder Gesteinsblock.", a: `
    Stein|Stone; Bruchstein|Cobblestone; Granit|Granite; Diorit|Diorite; Andesit|Andesite; Obsidian ||
    Tiefenschiefer|Deepslate; Sandstein|Sandstone; Netherrack; Endstein|End Stone; Basalt; Tuff; Kalzit|Calcite; Schwarzstein|Blackstone; Prismarin|Prismarine; Steinziegel|Stone Bricks; Ziegelsteine|Bricks; Grundgestein|Bedrock ||
    Roter Sandstein|Red Sandstone; Moosiger Bruchstein|Mossy Cobblestone; Moosiger Steinziegel|Mossy Stone Bricks; Polierter Granit|Polished Granite; Polierter Diorit|Polished Diorite; Polierter Andesit|Polished Andesite; Glatter Stein|Smooth Stone; Gemeißelter Steinziegel|Chiseled Stone Bricks; Rissiger Steinziegel|Cracked Stone Bricks; Polierter Tiefenschiefer|Polished Deepslate; Tiefenschieferziegel|Deepslate Bricks; Weinender Obsidian|Crying Obsidian; Glatter Basalt|Smooth Basalt; Polierter Basalt|Polished Basalt; Polierter Schwarzstein|Polished Blackstone; Tuffziegel|Tuff Bricks; Schlammziegel|Mud Bricks ||
    Netherziegel|Nether Bricks; Roter Netherziegel|Red Nether Bricks; Endsteinziegel|End Stone Bricks; Prismarinziegel|Prismarine Bricks; Dunkler Prismarin|Dark Prismarine; Polierter Tuff|Polished Tuff; Gemeißelter Tiefenschiefer|Chiseled Deepslate; Bruchtiefenschiefer|Cobbled Deepslate; Rissige Tiefenschieferziegel|Cracked Deepslate Bricks; Tiefenschieferfliesen|Deepslate Tiles; Polierte Schwarzsteinziegel|Polished Blackstone Bricks; Gemeißelter Sandstein|Chiseled Sandstone; Glatter Sandstein|Smooth Sandstone; Geschnittener Sandstein|Cut Sandstone; Gemeißelter Tuff|Chiseled Tuff; Tropfsteinblock|Dripstone Block; Gemeißelter Netherziegel|Chiseled Nether Bricks; Spitzer Tropfstein|Pointed Dripstone ||
    Verstärkter Tiefenschiefer|Reinforced Deepslate; Rissige Netherziegel|Cracked Nether Bricks; Gemeißelter Polierter Schwarzstein|Chiseled Polished Blackstone; Rissige Polierte Schwarzsteinziegel|Cracked Polished Blackstone Bricks; Gemeißelter Tuffziegel|Chiseled Tuff Bricks` },

  { kat: "Blöcke", text: "Nenne einen Block, der Licht abgibt.", a: `
    Fackel|Torch; Glowstone|Leuchtstein; Laterne|Lantern; Lava; Redstone-Lampe|Redstone Lamp; Leuchtfeuer|Beacon ||
    Seelenfackel|Soul Torch; Seelenlaterne|Soul Lantern; Kürbislaterne|Jack o'Lantern; Meereslaterne|Sea Lantern; Magmablock|Magma Block; Lagerfeuer|Campfire; Feuer|Fire; Redstone-Fackel|Redstone Torch; Kerze|Candle; Endstab|End Rod; Netherportal|Nether Portal ||
    Froschlicht|Froglight; Leuchtflechte|Glow Lichen; Lichtblock|Light Block; Seelenlagerfeuer|Soul Campfire; Seelenfeuer|Soul Fire; Seegurke|Sea Pickle; Glühbeeren|Glow Berries; Aquisator|Conduit; Respawn-Anker|Respawn Anchor; Amethystcluster|Amethyst Cluster; Ofen|Furnace; Hochofen|Blast Furnace; Räucherofen|Smoker; Kupferfackel|Copper Torch; Kupferlaterne|Copper Lantern; Weinender Obsidian|Crying Obsidian ||
    Große Amethystknospe|Large Amethyst Bud; Mittlere Amethystknospe|Medium Amethyst Bud; Sculk-Katalysator|Sculk Catalyst; Sculk-Sensor|Sculk Sensor; Kalibrierter Sculk-Sensor|Calibrated Sculk Sensor; Enderportal|End Portal; Redstone-Erz|Redstone Ore; Enderkiste|Ender Chest; Kupferbirne|Copper Bulb ||
    Drachenei|Dragon Egg; Enderportalrahmen|End Portal Frame; Braustand|Brauständer|Brewing Stand; Brauner Pilz|Brown Mushroom; Kleine Amethystknospe|Small Amethyst Bud` },

  { kat: "Blöcke", text: "Nenne eine Blume, die man im Spiel findet.", a: `
    Löwenzahn|Dandelion; Mohn|Poppy; Sonnenblume|Sunflower; Rosenstrauch|Rose Bush|Rose; Rote Tulpe|Red Tulip|Tulpe|Tulip ||
    Blauorchidee|Blue Orchid|Orchidee|Orchid; Zierlauch|Allium; Porzellansternchen|Azure Bluet; Kornblume|Cornflower; Maiglöckchen|Lily of the Valley; Flieder|Lilac; Pfingstrose|Peony; Wiesenmargerite|Oxeye Daisy|Margerite; Wither-Rose|Wither Rose; Orange Tulpe|Orange Tulip ||
    Weiße Tulpe|White Tulip; Rosa Tulpe|Pink Tulip; Fackellilie|Torchflower; Krugpflanze|Pitcher Plant; Sporenblüte|Spore Blossom; Blühende Azalee|Flowering Azalea; Offene Augenblüte|Open Eyeblossom; Geschlossene Augenblüte|Closed Eyeblossom ||
    Rosa Blütenblätter|Pink Petals; Augenblüte|Eyeblossom; Azalee|Azalea; Chorusblume|Chorus Flower ||
    Kaktusblüte|Cactus Flower; Wildblumen|Wildflowers` },

  { kat: "Mobs", text: "Nenne einen Mob, der aus der Ferne angreift.", a: `
    Skelett|Skeleton; Ghast; Lohe|Blaze; Hexe|Witch; Plünderer|Pillager ||
    Eiswanderer|Stray; Morast|Bogged; Wither; Wächter|Guardian; Ältester Wächter|Elder Guardian; Shulker; Schneegolem|Snow Golem; Ertrunkener|Drowned; Enderdrache|Ender Dragon; Piglin ||
    Windböe|Breeze|Brise; Lama|Llama; Händlerlama|Trader Llama; Warden; Magier|Evoker ||
    Skelettreiter|Skeleton Horseman; Illusionist|Illusioner ||
    Spinnenreiter|Spider Jockey` },

  
  { kat: "Blöcke", text: "Nenne einen Block, der beim Rechtsklick ein Menü öffnet.", a: `
    Werkbank|Crafting Table; Ofen|Furnace; Truhe|Chest; Amboss|Anvil; Zaubertisch|Enchanting Table; Braustand|Brauständer|Brewing Stand ||
    Enderkiste|Ender Chest; Hochofen|Blast Furnace; Räucherofen|Smoker; Fass|Barrel; Trichter|Hopper; Spender|Dispenser; Werfer|Dropper; Schleifstein|Grindstone; Steinsäge|Stonecutter; Webstuhl|Loom; Kartentisch|Cartography Table; Schmiedetisch|Smithing Table; Shulkerkiste|Shulker Box; Leuchtfeuer|Beacon ||
    Fallentruhe|Trapped Chest; Handwerker|Crafter; Kommandoblock|Command Block; Lesepult|Lectern; Schild|Sign; Strukturblock|Structure Block ||
    Kettenkommandoblock|Chain Command Block; Wiederholender Kommandoblock|Repeating Command Block; Hängeschild|Hanging Sign ||
    Puzzleblock|Jigsaw Block` },

  { kat: "Blöcke", text: "Nenne einen Block, den man nur mit Behutsamkeit unverändert abbauen kann.", a: `
    Glas|Glass; Eis|Ice; Grasblock|Grass Block; Stein|Stone; Glasscheibe|Glass Pane ||
    Diamanterz|Diamond Ore; Kohleerz|Coal Ore; Myzel|Mycelium; Podsol|Podzol; Packeis|Packed Ice; Bücherregal|Bookshelf; Glowstone|Leuchtstein; Meereslaterne|Sea Lantern; Ton|Clay; Schneeblock|Snow Block; Melone|Melon; Gefärbtes Glas|Stained Glass; Enderkiste|Ender Chest ||
    Eisenerz|Iron Ore; Golderz|Gold Ore; Smaragderz|Emerald Ore; Lapislazuli-Erz|Lapis Lazuli Ore; Redstone-Erz|Redstone Ore; Kupfererz|Copper Ore; Netherquarzerz|Nether Quartz Ore; Nethergolderz|Nether Gold Ore; Tiefenschiefer|Deepslate; Blaues Eis|Blue Ice; Spinnennetz|Cobweb; Laub|Blätter|Leaves; Seegras|Seagrass; Korallen|Coral|Röhrenkoralle|Tube Coral|Hirnkoralle|Brain Coral|Blasenkoralle|Bubble Coral|Feuerkoralle|Fire Coral|Hornkoralle|Horn Coral; Sculk; Amethystcluster|Amethyst Cluster; Gefärbte Glasscheibe|Stained Glass Pane || Korallenblock|Coral Block; Korallenfächer|Coral Fan; Toter Busch|Dead Bush; Farn|Fern; Gras|Short Grass; Sculk-Sensor|Sculk Sensor; Sculk-Katalysator|Sculk Catalyst; Große Amethystknospe|Large Amethyst Bud; Mittlere Amethystknospe|Medium Amethyst Bud; Leuchtflechte|Glow Lichen; Bienennest|Bee Nest ||
    Sculk-Schreier|Sculk Shrieker; Sculk-Ader|Sculk Vein; Kleine Amethystknospe|Small Amethyst Bud; Roter Pilzblock|Red Mushroom Block; Brauner Pilzblock|Brown Mushroom Block` },

  
  
  { kat: "Blöcke", text: "Nenne einen Block, den man am schnellsten mit der Schaufel abbaut.", a: `
    Erde|Dirt; Grasblock|Grass Block; Sand; Kies|Gravel; Ton|Clay ||
    Myzel|Mycelium; Podsol|Podzol; Roter Sand|Red Sand; Schnee|Snow; Seelensand|Soul Sand; Seelenerde|Soul Soil; Schlamm|Mud; Grobe Erde|Coarse Dirt; Wurzelboden|Rooted Dirt; Ackerland|Farmland; Erdpfad|Dirt Path|Grasweg ||
    Betonpulver|Concrete Powder; Schneeblock|Snow Block ||
    Verdächtiger Sand|Suspicious Sand; Schneeschicht|Snow Layer ||
    Verdächtiger Kies|Suspicious Gravel` },

  { kat: "Blöcke", text: "Nenne einen Block, den es auch als Mauer gibt.", a: `
    Bruchstein|Cobblestone; Steinziegel|Stone Bricks; Sandstein|Sandstone; Ziegelsteine|Bricks; Granit|Granite; Diorit|Diorite; Andesit|Andesite ||
    Moosiger Bruchstein|Mossy Cobblestone; Moosiger Steinziegel|Mossy Stone Bricks; Roter Sandstein|Red Sandstone; Netherziegel|Nether Bricks; Roter Netherziegel|Red Nether Bricks; Endsteinziegel|End Stone Bricks; Prismarin|Prismarine; Schwarzstein|Blackstone; Bruchtiefenschiefer|Cobbled Deepslate; Schlammziegel|Mud Bricks ||
    Polierter Schwarzstein|Polished Blackstone; Polierter Tiefenschiefer|Polished Deepslate; Tiefenschieferziegel|Deepslate Bricks; Tuff ||
    Polierte Schwarzsteinziegel|Polished Blackstone Bricks; Tiefenschieferfliesen|Deepslate Tiles; Polierter Tuff|Polished Tuff; Tuffziegel|Tuff Bricks ||
    Harzziegel|Resin Bricks` },

  { kat: "Blöcke", text: "Nenne einen Block, der aus Holz besteht.", a: `
    Holzbretter|Planks|Bretter; Eichenstamm|Oak Log; Truhe|Chest; Werkbank|Crafting Table; Tür|Door; Zaun|Fence; Baumstamm|Log|Holz|Holzstamm ||
    Fass|Barrel; Bücherregal|Bookshelf; Notenblock|Note Block; Jukebox; Falltür|Trapdoor; Treppe|Stairs; Stufe|Slab; Schild|Sign; Knopf|Button; Druckplatte|Pressure Plate; Zauntor|Fence Gate; Leiter|Ladder; Komposter|Composter; Webstuhl|Loom; Kartentisch|Cartography Table; Schmiedetisch|Smithing Table; Lesepult|Lectern; Eichenbretter|Oak Planks ||
    Fichtenstamm|Spruce Log; Birkenstamm|Birch Log; Dschungelstamm|Jungle Log; Akazienstamm|Acacia Log; Schwarzeichenstamm|Dark Oak Log; Mangrovenstamm|Mangrove Log; Kirschstamm|Cherry Log; Blasseichenstamm|Pale Oak Log; Entrindeter Eichenstamm|Stripped Oak Log; Bambusblock|Block of Bamboo; Fallentruhe|Trapped Chest; Bienenstock|Beehive; Hängeschild|Hanging Sign; Gerüst|Scaffolding; Fichtenbretter|Spruce Planks; Birkenbretter|Birch Planks; Bognertisch|Fletching Table ||
    Karmesinbretter|Crimson Planks; Wirrbretter|Warped Planks; Bambusmosaik|Bamboo Mosaic; Gemeißeltes Bücherregal|Chiseled Bookshelf; Dschungelbretter|Jungle Planks; Akazienbretter|Acacia Planks; Schwarzeichenbretter|Dark Oak Planks; Mangrovenbretter|Mangrove Planks; Kirschbretter|Cherry Planks; Bambusbretter|Bamboo Planks; Karmesinstamm|Crimson Stem; Wirrstamm|Warped Stem ||
    Mangrovenwurzeln|Mangrove Roots; Schlammbedeckte Mangrovenwurzeln|Muddy Mangrove Roots` },

  { kat: "Blöcke", text: "Nenne einen Block, den man aus mehreren gleichen Gegenständen herstellt.", a: `
    Eisenblock|Iron Block|Block of Iron; Goldblock|Gold Block|Block of Gold; Diamantblock|Diamond Block|Block of Diamond; Smaragdblock|Emerald Block|Block of Emerald; Kohleblock|Coal Block|Block of Coal; Redstone-Block|Redstone Block|Block of Redstone ||
    Lapislazuliblock|Lapis Lazuli Block|Lapis Block|Block of Lapis Lazuli; Kupferblock|Copper Block|Block of Copper; Netheritblock|Netherite Block|Block of Netherite; Heuballen|Hay Bale; Schleimblock|Slime Block; Knochenblock|Bone Block; Wolle|Wool; Quarzblock|Quartz Block|Block of Quartz; Schneeblock|Snow Block; Honigblock|Honey Block; Ziegelsteine|Bricks ||
    Ton|Clay|Tonblock; Honigwabenblock|Honeycomb Block; Amethystblock|Block of Amethyst|Amethyst Block; Packeis|Packed Ice; Blaues Eis|Blue Ice; Prismarin|Prismarine; Prismarinziegel|Prismarine Bricks; Netherziegel|Nether Bricks; Netherwarzenblock|Nether Wart Block; Wirrwarzenblock|Warped Wart Block; Glowstone|Leuchtstein; Sandstein|Sandstone; Roter Sandstein|Red Sandstone; Steinziegel|Stone Bricks; Polierter Granit|Polished Granite; Polierter Diorit|Polished Diorite; Polierter Andesit|Polished Andesite; Bambusblock|Block of Bamboo ||
    Melone|Melon Block|Melonenblock; Trockener Tangblock|Dried Kelp Block; Roheisenblock|Block of Raw Iron; Rohkupferblock|Block of Raw Copper; Rohgoldblock|Block of Raw Gold; Werkbank|Crafting Table; Ofen|Furnace; Truhe|Chest; Schlammziegel|Mud Bricks ||
    Harzblock|Block of Resin; Harzziegel|Resin Bricks` },

  /* ================= ITEMS & WELT ================= */
  { kat: "Items", text: "Nenne ein Werkzeug oder eine Waffe.", a: `
    Schwert|Sword|Holzschwert|Wooden Sword|Steinschwert|Stone Sword|Eisenschwert|Iron Sword|Goldschwert|Golden Sword|Diamantschwert|Diamond Sword|Netheritschwert|Netherite Sword; Spitzhacke|Pickaxe|Holzspitzhacke|Wooden Pickaxe|Steinspitzhacke|Stone Pickaxe|Eisenspitzhacke|Iron Pickaxe|Goldspitzhacke|Golden Pickaxe|Diamantspitzhacke|Diamond Pickaxe|Netheritspitzhacke|Netherite Pickaxe|Picke; Axt|Axe|Holzaxt|Wooden Axe|Steinaxt|Stone Axe|Eisenaxt|Iron Axe|Goldaxt|Golden Axe|Diamantaxt|Diamond Axe|Netheritaxt|Netherite Axe; Bogen|Bow ||
    Schaufel|Shovel|Holzschaufel|Wooden Shovel|Steinschaufel|Stone Shovel|Eisenschaufel|Iron Shovel|Goldschaufel|Golden Shovel|Diamantschaufel|Diamond Shovel|Netheritschaufel|Netherite Shovel; Hacke|Hoe|Holzhacke|Wooden Hoe|Steinhacke|Stone Hoe|Eisenhacke|Iron Hoe|Goldhacke|Golden Hoe|Diamanthacke|Diamond Hoe|Netherithacke|Netherite Hoe; Angel|Angelrute|Fishing Rod; Armbrust|Crossbow; Dreizack|Trident; Feuerzeug|Flint and Steel|Feuerstein und Stahl; Schere|Shears ||
    Streitkolben|Mace; Schild|Shield; Eimer|Bucket|Wassereimer|Lavaeimer; Kompass|Compass; Fernrohr|Spyglass; Kupferschwert|Copper Sword; Kupferspitzhacke|Copper Pickaxe; Kupferaxt|Copper Axe ||
    Pfeil|Arrow|Spektralpfeil; Uhr|Clock; Leine|Lead; Schneeball|Snowball; Feuerkugel|Fire Charge; Bündel|Bundle; Bergungskompass|Recovery Compass; Feuerwerksrakete|Firework Rocket; Kupferschaufel|Copper Shovel; Kupferhacke|Copper Hoe; Speer|Spear ||
    Pinsel|Brush; Windladung|Wind Charge; Karotte am Stock|Carrot on a Stick; Wirrpilz am Stock|Warped Fungus on a Stick; Debug-Stab|Debug Stick` },
  { kat: "Items", text: "Nenne etwas, das man essen kann.", a: `
    Brot|Bread; Apfel|Apple; Goldener Apfel|Golden Apple; Steak; Karotte|Carrot; Kuchen|Cake ||
    Gebackene Kartoffel|Baked Potato; Kartoffel|Potato; Keks|Cookie; Melonenscheibe|Melone|Melon Slice; Gebratenes Schweinefleisch|Cooked Porkchop|Schweinekotelett; Faules Fleisch|Rotten Flesh; Pilzsuppe|Mushroom Stew; Gebratenes Hühnchen|Cooked Chicken ||
    Verzauberter Goldener Apfel|Enchanted Golden Apple|Notch Apfel|Notch Apple; Goldene Karotte|Golden Carrot; Kürbiskuchen|Pumpkin Pie; Süßbeeren|Sweet Berries; Leuchtbeeren|Glühbeeren|Glow Berries; Honigflasche|Honey Bottle; Trockener Seetang|Dried Kelp; Gebratener Lachs|Cooked Salmon; Gebratener Kabeljau|Cooked Cod; Roher Lachs|Raw Salmon; Roher Kabeljau|Raw Cod; Rohes Hühnchen|Raw Chicken; Rohes Rindfleisch|Raw Beef; Rohes Schweinefleisch|Raw Porkchop ||
    Gebratenes Hammelfleisch|Cooked Mutton; Rohes Hammelfleisch|Raw Mutton; Gebratenes Kaninchen|Cooked Rabbit; Rohes Kaninchen|Raw Rabbit; Rote Bete|Beetroot; Rote-Bete-Suppe|Beetroot Soup; Kaninchenragout|Rabbit Stew; Giftige Kartoffel|Poisonous Potato; Spinnenauge|Spider Eye; Chorusfrucht|Chorus Fruit; Tropenfisch|Tropical Fish; Kugelfisch|Pufferfish ||
    Verdächtiger Eintopf|Suspicious Stew` },
  { kat: "Items", text: "Nenne eine Verzauberung.", a: `
    Schärfe|Sharpness; Reparatur|Mending; Haltbarkeit|Unbreaking; Effizienz|Efficiency; Glück|Fortune; Plünderung|Looting ||
    Schutz|Protection; Behutsamkeit|Silk Touch; Unendlichkeit|Infinity; Stärke|Power; Feuerschutz|Fire Protection; Federfall|Feather Falling; Verbrennung|Fire Aspect; Rückstoß|Knockback; Dornen|Thorns; Wasserläufer|Depth Strider ||
    Fluch der Bindung|Curse of Binding|Bindung; Fluch des Verschwindens|Curse of Vanishing|Verschwinden; Explosionsschutz|Blast Protection; Projektilschutz|Projectile Protection; Atmung|Respiration; Wasseraffinität|Aqua Affinity; Frostläufer|Frost Walker; Seelenläufer|Soul Speed; Bann|Smite; Nemesis der Gliederfüßer|Bane of Arthropods; Schlag|Punch; Flamme|Flame; Köder|Lure; Glück des Meeres|Luck of the Sea; Treue|Loyalty; Mehrfachschuss|Multishot; Durchschuss|Piercing; Schnellladen|Quick Charge ||
    Sog|Riptide; Blitzschlag|Channeling; Aufspießen|Impaling; Schwungkraft|Sweeping Edge|Sweeping ||
    Dichte|Density; Durchbruch|Breach; Windstoß|Wind Burst; Schleichtempo|Swift Sneak|Schnelles Schleichen` },
  { kat: "Items", text: "Nenne einen Statuseffekt.", a: `
    Geschwindigkeit|Speed; Regeneration; Stärke|Strength; Unsichtbarkeit|Invisibility; Nachtsicht|Night Vision; Vergiftung|Poison ||
    Langsamkeit|Slowness; Eile|Haste; Sprungkraft|Jump Boost; Feuerresistenz|Fire Resistance; Wasseratmung|Water Breathing; Resistenz|Resistance; Schwäche|Weakness; Verwelken|Wither; Blindheit|Blindness; Hunger; Absorption; Langsames Fallen|Slow Falling; Schnelligkeit|Swiftness ||
    Abbaulähmung|Mining Fatigue; Sofortheilung|Instant Health; Direktschaden|Instant Damage; Übelkeit|Nausea; Zusatzherzen|Health Boost; Sättigung|Saturation; Leuchten|Glowing; Schwebe|Levitation; Glück|Luck; Pech|Bad Luck; Schildkrötenmeister|Turtle Master; Conduit-Kraft|Conduit Power; Delfingunst|Dolphin's Grace; Unheil|Bad Omen; Held des Dorfes|Hero of the Village; Dunkelheit|Darkness; Gift; Heilung|Healing; Springen|Leaping ||
    Raid-Omen|Raid Omen; Prüfungs-Omen|Trial Omen; Schaden|Harming|Sofortschaden ||
    Windgeladen|Wind Charged; Triefend|Oozing; Befallen|Infested; Gewebt|Weaving` },
  { kat: "Items", text: "Nenne etwas, das man von Dorfbewohnern oder dem Fahrenden Händler kaufen kann.", a: `
    Verzaubertes Buch|Enchanted Book|Zauberbuch; Brot|Bread; Diamantspitzhacke|Diamond Pickaxe; Apfel|Apple; Glocke|Bell ||
    Karte|Map|Leere Karte; Kuchen|Cake; Keks|Cookie; Glas|Glass; Bücherregal|Bookshelf; Enderperle|Ender Pearl; Lapislazuli|Lapis Lazuli; Redstone; Pfeil|Arrow; Bogen|Bow; Schere|Shears; Eisenschwert|Iron Sword ||
    Laterne|Lantern; Kompass|Compass; Uhr|Clock; Namensschild|Name Tag; Fernrohr|Spyglass; Sattel|Saddle; Bett|Bed; Wolle|Wool; Teppich|Carpet; Banner; Eisenhelm|Iron Helmet; Eisenbrustplatte|Iron Chestplate; Eisenhose|Iron Leggings; Eisenstiefel|Iron Boots; Diamantschwert|Diamond Sword; Diamantaxt|Diamond Axe; Diamantschaufel|Diamond Shovel; Diamanthelm|Diamond Helmet; Kürbiskuchen|Pumpkin Pie; Goldene Karotte|Golden Carrot; Schild|Shield; Kettenrüstung|Chainmail Armor; Lagerfeuer|Campfire; Rahmen|Item Frame; Leuchtstein|Glowstone ||
    Flasche mit Erfahrung|Fläschchen mit Erfahrung|Bottle o' Enchanting; Spektralpfeil|Spectral Arrow; Armbrust|Crossbow; Lederpferderüstung|Leather Horse Armor; Lederkappe|Leather Cap; Lederjacke|Leather Tunic; Lederhose|Leather Pants; Ziegelstein|Brick; Gemälde|Painting; Glitzernde Melonenscheibe|Glistering Melon Slice; Eisenschaufel|Iron Shovel; Eisenspitzhacke|Iron Pickaxe; Steinaxt|Stone Axe; Diamanthacke|Diamond Hoe; Eisenaxt|Iron Axe; Diamantbrustplatte|Diamond Chestplate; Diamanthose|Diamond Leggings; Diamantstiefel|Diamond Boots; Terrakotta|Terracotta; Gebratenes Hühnchen|Cooked Chicken; Gebratenes Schweinefleisch|Cooked Porkchop; Kürbis|Pumpkin; Knochenmehl|Bone Meal; Erkundungskarte|Explorer Map ||
    Banner-Vorlage|Banner Pattern; Packeis|Packed Ice; Blaues Eis|Blue Ice; Moos|Moss Block; Seegurke|Sea Pickle; Schleimball|Slimeball; Tannensetzling|Spruce Sapling; Kaninchenragout|Rabbit Stew; Kaktus|Cactus; Seetang|Kelp` },
    { kat: "Items", text: "Nenne ein Item, das ein Mob fallen lässt.", a: `
    Knochen|Bone; Schießpulver|Gunpowder; Faden|String; Faules Fleisch|Rotten Flesh; Pfeil|Arrow; Enderperle|Ender Pearl ||
    Spinnenauge|Spider Eye; Leder|Leather; Feder|Feather; Wolle|Wool; Schleimball|Slimeball; Lohenrute|Blaze Rod; Ghastträne|Ghast Tear; Steak; Kohle|Coal; Eisenbarren|Iron Ingot ||
    Rohes Hühnchen|Raw Chicken; Rohes Schweinefleisch|Raw Porkchop|Schweinefleisch; Rohes Rindfleisch|Raw Beef|Rindfleisch; Hammelfleisch|Rohes Hammelfleisch|Mutton; Kaninchenfell|Rabbit Hide; Hasenfuß|Rabbit's Foot|Hasenpfote; Phantommembran|Phantom Membrane; Schulkerschale|Shulkerschale|Shulker Shell; Totem der Unsterblichkeit|Totem of Undying|Totem; Dreizack|Trident; Tintenbeutel|Ink Sac; Netherstern|Nether Star; Magmacreme|Magma Cream; Goldklumpen|Gold Nugget; Karotte|Carrot; Kartoffel|Potato; Roher Kabeljau|Raw Cod; Roher Lachs|Raw Salmon ||
    Leuchttintenbeutel|Glow Ink Sac; Prismarinsplitter|Prismarine Shard; Prismarinkristalle|Prismarine Crystals; Witherskelettschädel|Wither Skeleton Skull|Skelettschädel; Drachenatem|Dragon's Breath; Gürteltierpanzer|Armadillo Scute|Gürteltierschuppe; Gebratenes Hühnchen|Cooked Chicken; Glühsteinstaub|Glowstone Dust; Redstone; Zucker|Sugar; Glasflasche|Glass Bottle; Stock|Stick; Nautilusmuschel|Nautilus Shell; Mohn|Poppy; Tropenfisch|Tropical Fish; Kugelfisch|Pufferfish; Creeperkopf|Creeper Head; Zombiekopf|Zombie Head; Schallplatte|Music Disc ||
    Schildkrötenschuppe|Scute; Brisenrute|Breeze Rod; Windladung|Wind Charge; Nasser Schwamm|Wet Sponge` },

  { kat: "Items", text: "Nenne etwas, das man im Ofen als Brennstoff verwenden kann.", a: `
    Kohle|Coal; Holzkohle|Charcoal; Lavaeimer|Lava Bucket; Holzbretter|Bretter|Planks; Baumstamm|Holz|Log ||
    Stock|Stick; Kohleblock|Block of Coal; Lohenrute|Blaze Rod; Setzling|Baumsetzling|Sapling; Wolle|Wool; Werkbank|Crafting Table; Truhe|Chest; Bücherregal|Bookshelf ||
    Bogen|Bow; Angel|Angelrute|Fishing Rod; Holztür|Wooden Door|Tür; Zaun|Fence; Zauntor|Fence Gate; Holzschwert|Wooden Sword; Holzspitzhacke|Wooden Pickaxe; Holzaxt|Wooden Axe; Holzschaufel|Wooden Shovel; Holzhacke|Wooden Hoe; Holztreppe|Wooden Stairs|Treppe; Holzhalbplatte|Wooden Slab|Halbplatte; Boot|Boat; Leiter|Ladder; Schild|Sign; Teppich|Carpet; Bett|Bed; Holzknopf|Wooden Button; Holzdruckplatte|Wooden Pressure Plate; Falltür|Trapdoor; Fass|Barrel; Banner; Schüssel|Bowl ||
    Notenblock|Note Block; Pult|Lectern; Webstuhl|Loom; Komposter|Composter; Kartentisch|Cartography Table; Bognertisch|Fletching Table; Schmiedetisch|Smithing Table; Bambus|Bamboo; Armbrust|Crossbow; Gefangene Truhe|Trapped Chest; Tageslichtsensor|Daylight Detector; Trockener Seetang|Dried Kelp ||
    Trockener Seetang-Block|Block of Dried Kelp|Seetangblock; Bambusblock|Block of Bamboo; Hängeschild|Hanging Sign; Gemeißeltes Bücherregal|Chiseled Bookshelf; Bambusfloß|Bamboo Raft` },
    { kat: "Items", text: "Nenne einen Trank.", a: `
    Trank der Heilung|Heilung|Heiltrank|Healing; Trank der Schnelligkeit|Schnelligkeit|Geschwindigkeitstrank|Swiftness; Trank der Stärke|Stärke|Stärketrank|Strength; Trank der Regeneration|Regeneration; Trank der Feuerresistenz|Feuerresistenz|Feuerresistenztrank|Fire Resistance; Trank der Nachtsicht|Nachtsicht|Nachtsichttrank|Night Vision ||
    Trank der Unsichtbarkeit|Unsichtbarkeit|Unsichtbarkeitstrank|Invisibility; Trank der Wasseratmung|Wasseratmung|Water Breathing; Trank der Giftigkeit|Giftigkeit|Gift|Gifttrank|Poison; Trank der Schwäche|Schwäche|Weakness; Trank der Langsamkeit|Langsamkeit|Slowness; Trank des Springens|Springen|Sprungkraft|Sprungtrank|Leaping; Trank des Langsamen Fallens|Langsames Fallen|Slow Falling; Trank des Schildkrötenmeisters|Schildkrötenmeister|Turtle Master; Trank des Verderbens|Verderben|Schaden|Harming ||
    Wasserflasche|Water Bottle|Wassertrank; Seltsamer Trank|Awkward Potion; Dickflüssiger Trank|Thick Potion; Fader Trank|Mundane Potion; Wurftrank|Splash Potion; Verweiltrank|Lingering Potion; Trank des Glücks|Glück|Luck ||
    Trank der Windladung|Windladung|Wind Charging; Trank des Webens|Weben|Weaving; Trank des Triefens|Triefen|Oozing; Trank des Befalls|Befall|Infestation ||
    Trank der Verwesung|Verwesung|Decay` },
  { kat: "Welt", text: "Nenne ein Biom.", a: `
    Wüste|Desert; Dschungel|Jungle; Ebenen|Ebene|Plains; Wald|Forest; Ozean|Ocean; Taiga; Nether ||
    Savanne|Savanna; Sumpf|Swamp; Tafelberge|Badlands|Mesa; Verschneite Ebene|Schneeebene|Snowy Plains; Pilzinsel|Mushroom Fields|Mushroom Island; Dunkelwald|Dark Forest; Birkenwald|Birch Forest; Strand|Beach; Fluss|River; End|Das End|The End ||
    Kirschhain|Cherry Grove; Mangrovensumpf|Mangrove Swamp; Üppige Höhlen|Lush Caves; Tropfsteinhöhlen|Dripstone Caves; Deep Dark|Tiefes Dunkel; Gefrorene Gipfel|Frozen Peaks; Zerklüftete Gipfel|Jagged Peaks; Felsige Gipfel|Stony Peaks; Verschneite Hänge|Snowy Slopes; Hain|Grove; Wiese|Meadow; Eisstacheln|Ice Spikes; Bambusdschungel|Bamboo Jungle; Blumenwald|Flower Forest; Sonnenblumenebene|Sunflower Plains; Verschneite Taiga|Snowy Taiga; Gefrorener Ozean|Frozen Ocean; Tiefsee|Deep Ocean; Netherödland|Nether Wastes; Seelensandtal|Soul Sand Valley; Karmesinwald|Crimson Forest; Wirrwald|Warped Forest; Basaltdelta|Basalt Deltas ||
    Erodierte Tafelberge|Eroded Badlands; Bewaldete Tafelberge|Wooded Badlands; Lichter Dschungel|Sparse Jungle; Warmer Ozean|Warm Ocean; Lauwarmer Ozean|Lukewarm Ocean; Kalter Ozean|Cold Ocean; Windgepeitschte Hügel|Windswept Hills; Windgepeitschter Wald|Windswept Forest; Windgepeitschte Savanne|Windswept Savanna; Savannenplateau|Savanna Plateau; Verschneiter Strand|Snowy Beach; Gefrorener Fluss|Frozen River; Steinküste|Stony Shore; Fahler Garten|Pale Garden; Endinseln|End Highlands; Äußere Endinseln|End Midlands; Kleine Endinseln|Small End Islands; End Barrens; Extremhügel|Extreme Hills; Kalte Taiga|Cold Taiga ||
    Leere|The Void|Void; Alter Kiefernwald|Alte Kiefern-Taiga|Old Growth Pine Taiga; Alter Fichtenwald|Alte Fichten-Taiga|Old Growth Spruce Taiga; Alter Birkenwald|Old Growth Birch Forest; Windgepeitschte Kieshügel|Windswept Gravelly Hills; Tiefer Gefrorener Ozean|Deep Frozen Ocean; Tiefer Kalter Ozean|Deep Cold Ocean; Tiefer Lauwarmer Ozean|Deep Lukewarm Ocean; Riesenbaumtaiga|Giant Tree Taiga; Dschungelrand|Jungle Edge` },
  { kat: "Welt", text: "Nenne eine Struktur, die in der Welt generiert wird.", a: `
    Dorf|Village; Netherfestung|Nether Fortress; Wüstentempel|Wüstenpyramide|Desert Temple|Desert Pyramid; Dschungeltempel|Jungle Temple; Ozeanmonument|Ocean Monument; Festung|Stronghold ||
    Verlies|Dungeon; Verlassene Mine|Mine|Abandoned Mineshaft; Waldanwesen|Woodland Mansion; Iglu|Igloo; Schiffswrack|Shipwreck; Ruinenportal|Ruined Portal|Zerstörtes Portal; Bastion|Bastionsruine|Bastion Remnant; Endstadt|End City; Plündereraußenposten|Außenposten|Pillager Outpost; Tempel|Temple ||
    Hexenhütte|Swamp Hut|Witch Hut; Antike Stadt|Ancient City; Prüfungskammer|Trial Chambers|Prüfungskammern; Unterwasserruine|Ocean Ruins|Ozeanruine; Vergrabener Schatz|Buried Treasure; Pfadruinen|Trail Ruins; Sumpfhütte; Herrenhaus|Mansion; Dschungelpyramide|Jungle Pyramid ||
    Wüstenbrunnen|Desert Well; Fossil|Fossilien; Netherfossil|Nether Fossil; Endschiff|End Ship; Amethystgeode|Geode|Amethyst Geode; Monsterspawner|Spawner; Endinsel|End Island; Endportal|End Portal; Obsidianturm|Obsidian Pillar; Eisberg|Iceberg ||
    Zombie-Dorf|Zombie Village; Endtor|End Gateway` },
  { kat: "Welt", text: "Nenne etwas, das man im Ozean findet (Mobs zählen nicht).", a: `
    Seetang|Kelp; Seegras|Seagrass; Korallen|Koralle|Coral; Schiffswrack|Shipwreck; Ozeanmonument|Ocean Monument ||
    Prismarin|Prismarine; Meereslaterne|Sea Lantern; Schwamm|Sponge; Kies|Gravel; Sand; Ton|Clay; Wasser|Water; Seegurke|Sea Pickle; Eis|Ice; Unterwasserruine|Ocean Ruins; Vergrabener Schatz|Buried Treasure; Hirnkoralle|Brain Coral; Korallenriff|Coral Reef ||
    Blasenkoralle|Bubble Coral; Feuerkoralle|Fire Coral; Geweihkoralle|Horn Coral; Röhrenkoralle|Tube Coral; Korallenfächer|Coral Fan; Korallenblock|Coral Block; Nassschwamm|Wet Sponge; Blaues Eis|Blue Ice; Insel|Island ||
    Packeis|Packed Ice; Eisberg|Iceberg; Magmablock|Magma Block; Blasensäule|Bubble Column; Schatztruhe|Treasure Chest; Truhe|Chest; Dunkles Prismarin|Dark Prismarine; Prismarinziegel|Prismarine Bricks; Herz des Meeres|Heart of the Sea; Goldblock|Block of Gold; Schatzkarte|Treasure Map ||
    Tote Korallen|Dead Coral; Schildkrötenei|Turtle Egg; Lava; Höhle|Unterwasserhöhle|Underwater Cave; Schlucht|Ravine` },
  { kat: "Welt", text: "Nenne einen Block, der im Nether vorkommt.", a: `
    Netherrack|Netherstein; Seelensand|Soul Sand; Lava; Glowstone|Leuchtstein; Magmablock|Magma Block|Magma; Basalt ||
    Schwarzstein|Blackstone; Netherwarzenblock|Nether Wart Block; Wirrwarzenblock|Warped Wart Block; Seelenerde|Soul Soil; Knochenblock|Bone Block; Glutpilz|Shroomlight; Karmesin-Nylium|Crimson Nylium; Wirr-Nylium|Warped Nylium; Karmesinstamm|Crimson Stem; Wirrstamm|Warped Stem; Antiker Schutt|Ancient Debris; Netherquarzerz|Nether Quartz Ore; Nethergolderz|Nether Gold Ore; Feuer|Fire ||
    Weinende Ranken|Weeping Vines; Zwirbelnde Ranken|Twisting Vines; Netherwarze|Nether Wart; Karmesinwurzeln|Crimson Roots; Wirrwurzeln|Warped Roots; Netherspross|Nether Sprouts; Karmesinpilz|Crimson Fungus; Wirrpilz|Warped Fungus; Netherziegel|Nether Bricks; Netherziegelzaun|Nether Brick Fence; Vergoldeter Schwarzstein|Gilded Blackstone; Polierter Schwarzstein|Polished Blackstone; Weinender Obsidian|Crying Obsidian; Goldblock|Block of Gold; Truhe|Chest; Obsidian; Netherportal; Nylium; Kies|Gravel ||
    Schwarzsteinziegel|Polished Blackstone Bricks; Gemeißelter polierter Schwarzstein|Chiseled Polished Blackstone; Seelenfeuer|Soul Fire; Monsterspawner|Spawner; Netherziegeltreppe|Nether Brick Stairs; Netherziegelstufe|Nether Brick Slab; Schwarzsteintreppe|Blackstone Stairs; Schwarzsteinmauer|Blackstone Wall; Kette|Chain ||
    Rissige Schwarzsteinziegel|Cracked Polished Blackstone Bricks` },
  { kat: "Welt", text: "Nenne etwas, das man im End findet (Mobs zählen nicht).", a: `
    Endstein|End Stone; Obsidian; Chorusfrucht|Chorus Fruit; Endstadt|End City; Endschiff|End Ship; Elytra|Elytren; Purpurblock|Purpur Block ||
    Chorusblume|Chorus Flower; Chorusstängel|Chorus Plant|Chorus-Pflanze; Drachenei|Dragon Egg; Endkristall|End Crystal; Endportal|End Portal; Endtor|End Gateway; Drachenkopf|Dragon Head; Shulkerschale|Shulker Shell; Endstab|End Rod; Purpursäule|Purpur Pillar; Purpurtreppe|Purpur Stairs; Obsidianturm|Obsidian Pillar; Eisengitter|Iron Bars; Brauständer|Brewing Stand; Endinsel|Endinseln|End Island ||
    Purpurhalbplatte|Purpur Slab; Endsteinziegel|End Stone Bricks; Endportalrahmen|End Portal Frame; Leere|Void; Äußere Inseln|Outer End Islands; Drachenatem|Dragon's Breath; Bedrock|Grundgestein ||
    Hauptinsel|Main Island; Rückkehrportal|Exit Portal|Ausgangsportal; Fackel|Torch; Rahmen|Item Frame ||
    Diamant|Diamond; Eisenbarren|Iron Ingot; Goldbarren|Gold Ingot; Smaragd|Emerald; Truhe|Chest; Eisenpferderüstung|Iron Horse Armor; Sattel|Saddle; Diamantschwert|Diamond Sword; Diamantbrustplatte|Diamond Chestplate; Diamanthelm|Diamond Helmet; Diamantstiefel|Diamond Boots; Goldpferderüstung|Golden Horse Armor; Diamantpferderüstung|Diamond Horse Armor; Rote-Bete-Samen|Beetroot Seeds` },
  { kat: "Welt", text: "Nenne einen Block, der in Höhlen vorkommt.", a: `
    Stein|Stone; Kies|Gravel; Lava; Wasser|Water; Tiefenschiefer|Deepslate; Spinnennetz|Cobweb; Eisenerz|Iron Ore; Kohleerz|Coal Ore; Diamanterz|Diamond Ore; Erz|Ore ||
    Tuff; Tropfstein|Dripstone|Pointed Dripstone; Moos|Moos-Block|Moss Block; Amethyst; Lehm|Ton|Clay; Andesit|Andesite; Diorit|Diorite; Granit|Granite; Monsterspawner|Spawner; Fackel|Torch; Erde|Dirt; Golderz|Gold Ore; Redstone-Erz|Redstone Ore; Lapislazulierz|Lapis Lazuli Ore; Kupfererz|Copper Ore; Bruchstein|Cobblestone ||
    Kalzit|Calcite; Sporenblüte|Spore Blossom; Azalee|Azalea; Großes Tropfblatt|Big Dripleaf; Kleines Tropfblatt|Small Dripleaf; Hängende Wurzeln|Hanging Roots; Moosteppich|Moss Carpet; Leuchtbeerenranken|Cave Vines; Amethystdruse|Amethyst Cluster; Sculk; Sculk-Sensor|Sculk Sensor; Sculk-Schreier|Sculk Shrieker; Sculk-Katalysator|Sculk Catalyst; Schienen|Rails; Truhe|Chest; Obsidian; Glühbeeren|Glow Berries; Holzbretter|Planks; Zaun|Fence; Magmablock; Glühflechte|Glow Lichen; Sand ||
    Wurzelerde|Rooted Dirt; Glatter Basalt|Smooth Basalt; Knospender Amethyst|Budding Amethyst; Amethystblock|Block of Amethyst; Sculk-Ader|Sculk Vein; Verstärkter Tiefenschiefer|Reinforced Deepslate; Blühende Azalee|Flowering Azalea; Smaragderz|Emerald Ore; Amethystknospe|Amethyst Bud; Knochenblock|Bone Block; Azaleenlaub|Azalea Leaves ||
    Moosiger Bruchstein|Mossy Cobblestone; Tropfsteinblock|Dripstone Block` },
  { kat: "Welt", text: "Nenne etwas, das man in einem Dorf findet (Mobs zählen nicht).", a: `
    Haus|House; Brunnen|Well; Glocke|Bell; Bett|Bed; Werkbank|Crafting Table; Fackel|Torch ||
    Ofen|Furnace; Bücherregal|Bookshelf; Lagerfeuer|Campfire; Schmiede|Smithy|Schmiedehaus; Kirche|Church; Bibliothek|Library; Farm|Weizenfarm|Bauernhof; Heuballen|Hay Bale; Laterne|Lantern; Pfad|Weg|Grasweg|Dirt Path; Truhe|Chest; Weizen|Wheat; Zaun|Fence; Tür|Door; Feld|Field|Acker|Ackerland|Farmland ||
    Fass|Barrel; Amboss|Anvil; Schleifstein|Grindstone; Rauchofen|Smoker; Hochofen|Blast Furnace; Kessel|Cauldron; Brauständer|Brewing Stand; Webstuhl|Loom; Komposter|Composter; Kartentisch|Cartography Table; Bognertisch|Fletching Table; Pult|Lectern; Steinschneider|Stonecutter; Schmiedetisch|Smithing Table; Karotten|Carrot; Kartoffeln|Potato; Rote Bete|Beetroot; Kürbis|Pumpkin; Melone|Melon; Bruchstein|Cobblestone; Holzbretter|Planks; Glas|Glass; Glasscheibe|Glass Pane; Teppich|Carpet; Treppe|Stairs; Holz|Holzstamm|Log; Fenster|Window; Blume|Flower; Sandstein|Sandstone ||
    Metzgerei|Butcher Shop; Waffenschmiede|Weaponsmith; Rüstungsschmiede|Armorer; Gerberei|Tannery; Kartografenhaus|Cartographer House; Wasser|Water; Lava; Blumentopf|Flower Pot; Brot|Bread; Eisenbarren|Iron Ingot; Schäferhaus|Shepherd House; Fischerhütte|Fisher Cottage; Steinmetzhaus|Mason House; Setzling|Sapling ||
    Obsidian; Diamant|Diamond; Sattel|Saddle; Apfel|Apple` },
  { kat: "Welt", text: "Nenne eine Pflanze, die man anbauen kann.", a: `
    Weizen|Wheat; Karotte|Karotten|Carrot; Kartoffel|Kartoffeln|Potato; Kürbis|Pumpkin; Melone|Melon; Zuckerrohr|Sugar Cane ||
    Rote Bete|Beetroot; Kaktus|Cactus; Bambus|Bamboo; Kakaobohnen|Kakao|Cocoa Beans; Netherwarze|Nether Wart; Süßbeeren|Sweet Berries; Seetang|Kelp; Pilz|Pilze|Mushroom; Baumsetzling|Setzling|Sapling; Baum|Tree; Blume|Flower ||
    Glühbeeren|Leuchtbeeren|Glow Berries; Chorusblume|Chorus Flower; Fackelblume|Torchflower; Krugpflanze|Pitcher Plant; Wirrpilz|Warped Fungus; Karmesinpilz|Crimson Fungus; Weinende Ranken|Weeping Vines; Zwirbelnde Ranken|Twisting Vines; Seegras|Seagrass; Azalee|Azalea; Tropfblatt|Dripleaf; Seegurke|Sea Pickle; Seerosenblatt|Lily Pad|Lilienblatt; Sporenblüte|Spore Blossom; Brauner Pilz|Brown Mushroom; Roter Pilz|Red Mushroom ||
    Kürbiskerne|Pumpkin Seeds; Melonenkerne|Melon Seeds; Weizensamen|Wheat Seeds|Samen; Rote-Bete-Samen|Beetroot Seeds; Mangroven-Setzling|Mangrove Propagule; Efeu|Vines; Kleines Tropfblatt|Small Dripleaf; Großes Tropfblatt|Big Dripleaf; Mohn|Poppy; Löwenzahn|Dandelion; Sonnenblume|Sunflower; Farn|Fern; Tulpe|Tulip ||
    Fackelblumensamen|Torchflower Seeds; Krugpflanzenkapsel|Pitcher Pod; Kornblume|Cornflower; Blaue Orchidee|Blue Orchid` },
  { kat: "Welt", text: "Nenne etwas, das man in generierten Truhen finden kann.", a: `
    Eisenbarren|Iron Ingot; Goldbarren|Gold Ingot; Diamant|Diamond; Brot|Bread; Apfel|Apple; Smaragd|Emerald ||
    Knochen|Bone; Faden|String; Schießpulver|Gunpowder; Sattel|Saddle; Verzaubertes Buch|Enchanted Book; Goldener Apfel|Golden Apple; Namensschild|Name Tag; Lapislazuli|Lapis Lazuli; Redstone; Kohle|Coal; Obsidian; Enderperle|Ender Pearl; Weizen|Wheat; Papier|Paper ||
    Eisenpferderüstung|Iron Horse Armor; Goldpferderüstung|Golden Horse Armor; Diamantpferderüstung|Diamond Horse Armor; Eimer|Bucket; Spinnenauge|Spider Eye; Leine|Lead; Kompass|Compass; Karte|Map; Rote Bete|Beetroot; Kürbiskerne|Pumpkin Seeds; Melonenkerne|Melon Seeds; Weizensamen|Wheat Seeds; Faules Fleisch|Rotten Flesh; Knochenmehl|Bone Meal; Musikplatte|Music Disc; Feuerstein|Flint; Pfeil|Arrow; Diamantschwert|Diamond Sword; Diamantaxt|Diamond Axe; Diamantspitzhacke|Diamond Pickaxe; Eisenschwert|Iron Sword; Eisenhelm|Iron Helmet; Eisenbrustplatte|Iron Chestplate; Goldene Karotte|Golden Carrot; Buch|Book; Schienen|Rails|Rail; Fackel|Torch; Goldnugget; Stock|Stick ||
    Schmiedevorlage|Smithing Template; Netheritbarren|Netherite Ingot; Netheritschrott|Netherite Scrap; Verzauberter Goldener Apfel|Enchanted Golden Apple; Elytra|Elytren; Herz des Meeres|Heart of the Sea; Fernrohr|Spyglass; Nautilusmuschel|Nautilus Shell; Kartoffel|Potato; Karotte|Carrot; Kürbis|Pumpkin; Bambus|Bamboo; Eisennugget|Iron Nugget; Eisenspitzhacke|Iron Pickaxe; Eisenschaufel|Iron Shovel; Eisenhose|Iron Leggings; Eisenstiefel|Iron Boots; Setzling|Sapling; Rote-Bete-Samen|Beetroot Seeds; Antriebsschiene|Powered Rail; Aktivierungsschiene|Activator Rail; Sensorschiene|Detector Rail; Schatzkarte|Treasure Map; Armbrust|Crossbow; Erfahrungsfläschchen|Bottle o' Enchanting|Experience Bottle; TNT; Feuerzeug|Flint and Steel; Netherwarze|Nether Wart; Weinender Obsidian|Crying Obsidian; Echoscherbe|Echo Shard; Uhr|Clock ||
    Drachenkopf|Dragon Head; Rüstungsbesatz-Vorlage|Armor Trim Template; Töpferscherbe|Pottery Sherd; Goldschwert|Golden Sword; Goldbrustplatte|Golden Chestplate; Lederjacke|Leather Tunic; Gebratener Kabeljau|Cooked Cod; Gebratener Lachs|Cooked Salmon; Prismarinkristalle|Prismarine Crystals; Stolperdrahthaken|Tripwire Hook; Steinaxt|Stone Axe; Feuerkugel|Fire Charge; Glitzernde Melone|Glistering Melon Slice; Glühbeeren|Glow Berries; Antiker Schutt|Ancient Debris; Diamantbrustplatte|Diamond Chestplate; Diamanthelm|Diamond Helmet; Diamantstiefel|Diamond Boots; Diamanthose|Diamond Leggings; Diamantschaufel|Diamond Shovel; Spektralpfeil|Spectral Arrow; Goldblock|Block of Gold` },
  { kat: "Welt", text: "Nenne einen natürlichen Block, auf dem man in der Oberwelt läuft.", a: `
    Gras|Grasblock|Grass Block; Erde|Dirt; Sand; Stein|Stone; Schnee|Snow; Kies|Gravel ||
    Roter Sand|Red Sand; Myzel|Mycelium; Podsol|Podzol; Ton|Clay; Sandstein|Sandstone; Terrakotta|Terracotta; Eis|Ice; Pulverschnee|Powder Snow; Moos|Moss Block; Grobe Erde|Coarse Dirt; Granit|Granite; Diorit|Diorite; Andesit|Andesite; Schlamm|Mud ||
    Packeis|Packed Ice; Wurzelerde|Rooted Dirt; Tuff; Obsidian; Bedrock|Grundgestein; Blaues Eis|Blue Ice; Kalzit|Calcite; Tiefenschiefer|Deepslate; Magmablock|Magma Block; Roter Sandstein|Red Sandstone; Schneeblock|Snow Block; Wasser|Water ||
    Orangefarbene Terrakotta|Orange Terracotta; Gelbe Terrakotta|Yellow Terracotta; Braune Terrakotta|Brown Terracotta; Rote Terrakotta|Red Terracotta; Weiße Terrakotta|White Terracotta; Hellgraue Terrakotta|Light Gray Terracotta; Lava ||
    Mangrovenwurzeln|Mangrove Roots; Schlammige Mangrovenwurzeln|Muddy Mangrove Roots; Rote Sandstein|Red Sandstone Block` },

  /* ================= TECHNIK & COMMUNITY ================= */
  { kat: "Technik", text: "Nenne eine Redstone-Komponente.", a: `
    Redstone-Staub|Redstone Dust|Redstone; Kolben|Piston; Hebel|Lever; Redstone-Fackel|Redstone Torch; Trichter|Hopper ||
    Redstone-Verstärker|Repeater|Verstärker; Redstone-Komparator|Comparator|Komparator; Beobachter|Observer; Spender|Dispenser; Werfer|Dropper; Klebriger Kolben|Sticky Piston; Druckplatte|Pressure Plate; Knopf|Button; Redstone-Block|Redstone Block; Redstone-Lampe|Redstone Lamp ||
    Notenblock|Note Block; Stolperdraht|Tripwire; Stolperdrahthaken|Tripwire Hook; Tageslichtsensor|Daylight Detector; Zielblock|Target Block; Antriebsschiene|Powered Rail; Aktivierungsschiene|Activator Rail; Sensorschiene|Detector Rail; TNT; Befehlsblock|Command Block; Schleimblock|Slime Block; Honigblock|Honey Block; Blitzableiter|Lightning Rod; Schiene|Rail|Schienen ||
    Falltür|Trapdoor; Tür|Door; Zauntor|Fence Gate; Sculk-Sensor|Sculk Sensor; Kalibrierter Sculk-Sensor|Calibrated Sculk Sensor; Lesepult|Lectern; Crafter|Autocrafter; Plattenspieler|Jukebox; Sculk-Schreier|Sculk Shrieker; Glocke|Bell; Gewichtete Druckplatte|Weighted Pressure Plate; Holzdruckplatte|Wooden Pressure Plate; Steindruckplatte|Stone Pressure Plate; Steinknopf|Stone Button; Holzknopf|Wooden Button; Redstone-Erz|Redstone Ore ||
    Redstone-Truhe|Trapped Chest; Gemeißeltes Bücherregal|Chiseled Bookshelf; Eisentür|Iron Door; Pult` },

  { kat: "Technik", text: "Nenne einen Befehl (Chat-Befehl mit /).", a: `
    /give|give; /tp|tp|teleport; /gamemode|gamemode; /time|time; /kill|kill; /summon|summon ||
    /weather|weather; /setblock|setblock; /fill|fill; /effect|effect; /clear|clear; /difficulty|difficulty; /gamerule|gamerule; /seed|seed; /enchant|enchant; /xp|xp|experience|/experience; /op|op; /locate|locate ||
    /execute|execute; /clone|clone; /say|say; /tell|tell|msg|/msg; /kick|kick; /ban|ban; /stop|stop; /whitelist|whitelist; /spawnpoint|spawnpoint; /setworldspawn|setworldspawn; /scoreboard|scoreboard; /title|title; /particle|particle; /playsound|playsound; /data|data; /function|function; /tag|tag; /help|help ||
    /deop|deop; /pardon|pardon; /ban-ip|ban-ip; /pardon-ip|pardon-ip; /banlist|banlist; /list|list; /me|me; /advancement|advancement; /attribute|attribute; /bossbar|bossbar; /datapack|datapack; /defaultgamemode|defaultgamemode; /forceload|forceload; /item|item; /loot|loot; /place|place; /recipe|recipe; /reload|reload; /return|return; /ride|ride; /schedule|schedule; /spectate|spectate; /spreadplayers|spreadplayers; /stopsound|stopsound; /team|team; /teammsg|teammsg|tm|/tm; /tellraw|tellraw; /trigger|trigger; /worldborder|worldborder; /damage|damage; /fillbiome|fillbiome; /publish|publish; /save-all|save-all; /save-on|save-on; /save-off|save-off; /debug|debug; /perf|perf; /jfr|jfr; /setidletimeout|setidletimeout; /random|random; /tick|tick; /transfer|transfer; whisper; /locatebiome ||
    /replaceitem|replaceitem; /testfor|testfor; /toggledownfall|toggledownfall; /achievement|achievement; /dialog; /waypoint; /stats; /entitydata; /blockdata; /testforblock; /testforblocks; /ability; /camera; /clearspawnpoint; /event; /fog; /hud; /mobevent; /music; /structure; /tickingarea; /playanimation; /inputpermission; /camerashake; /volumearea; /wsserver|connect` },

  { kat: "Technik", text: "Nenne eine Gamerule.", a: `
    keepInventory|Inventar behalten; mobGriefing; doDaylightCycle; doMobSpawning; doWeatherCycle ||
    randomTickSpeed; doFireTick; commandBlockOutput; naturalRegeneration; doInsomnia; announceAdvancements; playersSleepingPercentage; doImmediateRespawn; showDeathMessages; sendCommandFeedback ||
    spawnRadius; fallDamage; fireDamage; drowningDamage; freezeDamage; doEntityDrops; doTileDrops; doMobLoot; maxEntityCramming; doLimitedCrafting; logAdminCommands; reducedDebugInfo; disableRaids; doPatrolSpawning; doTraderSpawning; doWardenSpawning ||
    universalAnger; forgiveDeadPlayers; spectatorsGenerateChunks; disableElytraMovementCheck; maxCommandChainLength; commandModificationBlockLimit; blockExplosionDropDecay; mobExplosionDropDecay; tntExplosionDropDecay; snowAccumulationHeight; waterSourceConversion; lavaSourceConversion; globalSoundEvents; playersNetherPortalDelay; showCoordinates; pvp; tntExplodes; respawnBlocksExplode; recipesUnlock; showDaysPlayed; showTags ||
    locatorBar; playersNetherPortalCreativeDelay; doVinesSpread; enderPearlsVanishOnDeath; projectilesCanBreakBlocks; allowEnteringNetherUsingPortals; maxCommandForkCount; gameLoopFunction` },

  { kat: "Technik", text: "Nenne eine Art von Farm, die man in Minecraft bauen kann.", a: `
    Eisenfarm|Iron Farm; XP-Farm|Erfahrungsfarm|XP Farm; Mobfarm|Mob Farm; Weizenfarm|Wheat Farm; Zuckerrohrfarm|Sugar Cane Farm ||
    Kürbisfarm|Pumpkin Farm; Melonenfarm|Melon Farm; Kaktusfarm|Cactus Farm; Bambusfarm|Bamboo Farm; Hühnerfarm|Chicken Farm; Schafsfarm|Wollfarm|Sheep Farm; Kuhfarm|Cow Farm; Goldfarm|Gold Farm; Creeperfarm|Creeper Farm; Kartoffelfarm|Potato Farm; Tierfarm|Animal Farm|Zuchtfarm ||
    Karottenfarm|Carrot Farm; Hexenfarm|Witch Farm; Endermanfarm|Enderman Farm; Skelettfarm|Skeleton Farm; Zombiefarm|Zombie Farm; Schleimfarm|Slime Farm; Kelpfarm|Kelp Farm; Honigfarm|Honey Farm; Netherwarzenfarm|Nether Wart Farm; Wither-Skelett-Farm|Wither Skeleton Farm; Beerenfarm|Sweet Berry Farm; Tropfsteinfarm|Dripstone Farm; Kakaofarm|Cocoa Farm; Obsidianfarm|Obsidian Farm; Raidfarm|Raid Farm; Guardianfarm|Guardian Farm; Tintenfischfarm|Squid Farm; Spinnenfarm|Spider Farm; Schweinefarm|Pig Farm; Fleischfarm|Meat Farm; Knochenmehlfarm|Bone Meal Farm; Holzfarm|Wood Farm|Log Farm; Bruchsteinfarm|Cobblestone Farm|Cobblestone Generator ||
    Baumfarm|Tree Farm; Schwarzpulverfarm|Gunpowder Farm; Lohenfarm|Blaze Farm; Piglin-Handelsfarm|Piglin Bartering Farm; Axolotlfarm|Axolotl Farm; Leuchtbeerenfarm|Glow Berry Farm; Chorusfruchtfarm|Chorus Fruit Farm; Pilzfarm|Mushroom Farm; Schwammfarm|Sponge Farm; Ertrunkenenfarm|Drowned Farm; Plündererfarm|Pillager Farm; Eierfarm|Egg Farm; Sandfarm|Sand Farm; Fischfarm|Fish Farm; Lederfarm|Leather Farm; Netherquarzfarm|Quartz Farm; Hoglinfarm; Dorfbewohnerfarm|Villager Breeder|Dorfbewohner-Zuchtfarm; Blumenfarm|Flower Farm; Rote-Bete-Farm|Beetroot Farm; Enderperlenfarm|Ender Pearl Farm; Basaltfarm ||
    Ghastfarm|Ghast Farm; Shulkerfarm|Shulker Farm; Magmawürfelfarm|Magma Cube Farm; Phantomfarm; Ziegenfarm|Goat Farm; Kaninchenfarm|Rabbit Farm; Lachsfarm|Salmon Farm; Totemfarm; Moosfarm|Moss Farm; Seegurkenfarm|Sea Pickle Farm` },

  { kat: "Technik", text: "Nenne einen Begriff aus der Technik-Szene von Minecraft (Redstone-Bauten, Farmen, Tricks).", a: `
    Mob-Grinder|Mob Grinder; TNT-Kanone|TNT Cannon; Item-Sorter|Item Sorter|Sortieranlage; Flying Machine|Flugmaschine; Piston-Tür|Piston Door ||
    Zero-Tick|Zero Tick; Redstone-Uhr|Redstone Clock|Clock|Taktgeber; Hopper-Clock|Hopper Clock; Observer-Clock|Observer Clock; Chunkloader|Chunk Loader; Duper|Dupe-Maschine; Lag Machine|Lagmaschine; Auto-Smelter|Auto Smelter; Aufzug|Fahrstuhl|Elevator; Geheimtür|Hidden Door|Secret Door; Steingenerator|Cobblestone Generator; Autofarm|Automatische Farm; Schienensystem|Rail System|Minecart System; Falle|Trap ||
    Item-Aufzug|Item Elevator; Wasseraufzug|Bubble Column Elevator; Redstone-Computer|Redstone Computer; ALU; RAM|Redstone-Speicher; Flip-Flop|T-Flip-Flop|T Flip Flop; RS-Latch|RS-NOR-Latch|RS Latch; Pulsverlängerer|Pulse Extender; Pulsbegrenzer|Pulse Limiter; BUD|Block Update Detector; Quasi-Konnektivität|Quasi Connectivity; AFK-Farm|AFK Farm; Burnout|Torch Burnout; Befehlsblock-Bauten|Command Block Creation; Datapack|Datenpaket; Handelshalle|Trading Hall; Lagersystem|Storage System; Item-Filter; Passwort-Tür|Password Door|Combination Lock|Codeschloss; Zugbrücke|Drawbridge; 7-Segment-Anzeige|Seven Segment Display; Autocrafter; Fackelturm|Torch Tower ||
    UND-Gatter|AND Gate; ODER-Gatter|OR Gate; NICHT-Gatter|NOT Gate; XOR-Gatter|XOR Gate; NAND-Gatter|NAND Gate; NOR-Gatter|NOR Gate; Multiplexer; Binärzähler|Binary Counter; Doppelkolben-Extender|Double Piston Extender; Mobfalle|Mob Trap; Spawner-Farm|Spawner Farm; TNT-Duper|TNT Duper; Sandduper|Sand Duper; Slime-Chunk|Slime Chunk; Tür 3x3|3x3 Piston Door; Tunnelbohrer|Tunnel Bore; Komparator-Uhr|Comparator Clock; Schieberegister|Shift Register; Kolbenaufzug|Piston Elevator; Spieler-Detektor|Player Detector; Spawnproofing|Mob-Proofing; Villager Breeder|Dorfbewohnerzucht ||
    Update-Suppressor|Update Suppression; Schienen-Duper|Rail Duper; Bedrock-Breaker|Bedrock Breaker` },

  { kat: "Technik", text: "Nenne eine Plattform, auf der man Minecraft spielen kann.", a: `
    PC|Windows; Xbox; PlayStation; Nintendo Switch|Switch; Android; iOS|iPhone; Handy|Smartphone|Mobile ||
    Mac|macOS; Linux; PS4|PlayStation 4; PS5|PlayStation 5; Xbox One; Xbox Series X|Xbox Series S|Xbox Series; Xbox 360; PS3|PlayStation 3; Wii U; Konsole|Console; Tablet ||
    Nintendo Switch 2|Switch 2; Nintendo 3DS|3DS|New Nintendo 3DS; PS Vita|PlayStation Vita|Vita; Fire OS|Amazon Fire|Fire Tablet; Apple TV|tvOS; Raspberry Pi; Oculus Rift|Rift; Gear VR|Samsung Gear VR; Browser|Webbrowser ||
    Chromebook; Fire TV; Windows Phone; iPad|iPadOS; Windows 10 Mobile; Chrome OS ||
    PS VR|PlayStation VR; Windows Mixed Reality; Meta Quest|Oculus Quest|Quest` },

  { kat: "Technik", text: "Nenne eine bekannte Minecraft-Mod.", a: `
    Optifine; Forge|Minecraft Forge; Fabric; Sodium; Create ||
    Iris|Iris Shaders; JEI|Just Enough Items; Biomes O' Plenty|Biomes O Plenty; Tinkers' Construct|Tinkers Construct; Thaumcraft; IndustrialCraft|IndustrialCraft 2; Applied Energistics|AE2; Mekanism; Twilight Forest; JourneyMap; Pixelmon ||
    Replay Mod|ReplayMod; Xaero's Minimap|Xaeros Minimap; Farmer's Delight|Farmers Delight; Waila|Hwyla|Jade; Lithium; Thermal Expansion; BuildCraft|Buildcraft; Galacticraft; Immersive Engineering; Botania; Ender IO|EnderIO; Mo' Creatures|Mo Creatures; Not Enough Items|NEI; WorldEdit; Origins; Alex's Mobs; Ars Nouveau; Litematica; Carpet Mod|Carpet; Cobblemon; REI|Roughly Enough Items; NeoForge ||
    Railcraft; Chisel; Waystones; Iron Chests; Lucky Block; Flan's Mod; Millénaire|Millenaire; Project Red|ProjectRed; RFTools; Tough as Nails; Mowzie's Mobs; Rei's Minimap; Dynamic Lights|LambDynamicLights; Mod Menu|ModMenu; Fabric API; Architectury; Better Combat; Sophisticated Backpacks; Quark; Distant Horizons; Embeddium; Starlight; Phosphor; VoxelMap; Inventory Tweaks; EMI; Quilt|Quilt Loader; Pam's Harvestcraft|Harvestcraft; Draconic Evolution; Extra Utilities; ProjectE; Blood Magic; Forestry; Mystical Agriculture; Terralith; Biomes You'll Go|BYG; Storage Drawers; Supplementaries; Alex's Caves; Ice and Fire; Chisel and Bits|Chisels & Bits; BiblioCraft; Minecraft Comes Alive|MCA; AppleSkin; Mouse Tweaks; FerriteCore; Xaero's World Map; Too Many Items|TMI ||
    Aether|The Aether; Equivalent Exchange; RedPower; Mystcraft; Better Than Wolves; Tweakeroo; MiniHUD; MaLiLib; Indium; Entity Culling; KubeJS; LiteLoader; Rift; ModLoader; Nature's Compass; Roguelike Dungeons` },

  
  
  
  { kat: "Community", text: "Nenne ein benanntes Minecraft-Update.", a: `
    Nether Update|Nether-Update; Caves & Cliffs|Caves and Cliffs|Höhlen und Felsen; Wild Update|The Wild Update; Tricky Trials; Village & Pillage|Village and Pillage; Combat Update; Update Aquatic|Aquatic Update ||
    Trails & Tales|Trails and Tales; Buzzy Bees; Adventure Update; Exploration Update; Redstone Update ||
    World of Color; Horse Update; Bountiful Update; Frostburn Update; Update that Changed the World|Changed the World; Pretty Scary Update; Bundles of Bravery; Copper Age|The Copper Age ||
    Garden Awakens|The Garden Awakens; Spring to Life; Chase the Skies; Caves & Cliffs Part II|Caves and Cliffs Part 2; Armored Paws ||
    Mounts of Mayhem; Better Together Update` },

  { kat: "Community", text: "Nenne ein Server-Minigame.", a: `
    BedWars|Bed Wars; SkyWars|Sky Wars; Hunger Games|Survival Games; Build Battle|Bauwettbewerb; Spleef ||
    Murder Mystery|Murder; Capture the Flag|CTF; TNT Run|TNT-Rennen; Parkour|Jump and Run; Duels|Duelle; Skyblock|SkyBlock; UHC|Ultra Hardcore; KitPvP|Kit PvP; Prison|Gefängnis; Factions; The Bridge|Bridges ||
    Cops and Crims|CopsNCrims; Paintball; Quake|Quakecraft; Dropper; Mega Walls|Walls; Hide and Seek|Verstecken; Prop Hunt|Prophunt; Death Run; Tower Wars; Speed UHC; Warlords; Blitz Survival Games|Blitz SG; Smash Heroes; Arcade Games; Zombies|Zombie Survival; Wizards; Eggwars; KnockbackFFA|Knockback; MLG Rush; FFA|Free for All; Team Deathmatch|TDM; TTT|Trouble in Terrorist Town; Battle Royale ||
    Lucky Block Wars|Lucky Blocks; Sumo; Boxing; The Pit|Pit; TNT Tag; Gladiators; Bootrennen|Boat Racing; Elytra Racing; Pixel Painters|Pixel Painter; Guess the Build; Tower Defense; King of the Hill; Infection; Party Games; Throw Out; Dragon Wars; Blocking Dead; OITC|One in the Chamber; Block Hunt; Dodgeball; Mob Arena; Block Party; Annihilation|Anni; Gun Game; Bingo|Lockout ||
    Cake Wars|CakeWars; Wool Wars|WoolWars; Hole in the Wall; Farm Hunt; Ender Spleef; Galaxy Wars; Hypixel Says; Snowball Fight|Schneeballschlacht; Domination; Horse Racing|Pferderennen; Tic Tac Toe; Treasure Hunt|Schatzsuche` },

  { kat: "Community", text: "Nenne einen bekannten Minecraft-Server oder ein Servernetzwerk.", a: `
    Hypixel; GommeHD|Gomme|GommeHD.net; Mineplex; CubeCraft; 2b2t ||
    The Hive|Hive; Lifeboat; Timolia; GrieferGames; Wynncraft; Hermitcraft; Dream SMP; Donut SMP|DonutSMP; Minehut ||
    ManaCube; PvPWars; Mineville; Complex Gaming|ComplexGaming; Minecraft Realms|Realms; Funcraft; Minemen Club; Craft Attack; Minecraft Championship|MCC|MC Championship ||
    Lifesteal SMP; Empires SMP; QSMP; Herobrine.org; Epicube; Mineland; MCCentral|MC Central; Minesaga; Cytooxien; ClashMC ||
    0b0t; Constantiam; BlocksMC; PikaNetwork` },

  { kat: "Community", text: "Nenne einen bekannten Minecraft-YouTuber oder -Streamer.", a: `
    Dream; Paluten; Gronkh; GommeHD; DanTDM ||
    Dner; Unge; PewDiePie; Stampy|StampyLongNose; CaptainSparklez; TommyInnit; Skeppy; Sapnap; GeorgeNotFound|George; BadBoyHalo; Ranboo; Technoblade ||
    Wilbur Soot; Tubbo; Philza|Ph1LzA; Schlatt|Jschlatt; Grian; Mumbo Jumbo; Etho|EthosLab; Xisuma; Zombey|ZombeyHD; Rewinside; Sarazar; HandOfBlood; Quackity; SSundee; Aphmau; Karl Jacobs ||
    ilmango; Smallishbeans; Fundy; Nihachu; Preston; PopularMMOs; LDShadowLady; Maudado; Bastighg; Cubfan135; Tango Tek; Impulse SV; BdoubleO100; PearlescentMoon|Pearl; ConCrafter; ApeCrafter; Pandorya; Punz; Eret; Foolish Gamers|Foolish; Vegetta777|Vegetta; Vikkstar123|Vikkstar; FitMC; iJevin|Jevin; Scar|GoodTimesWithScar; CallMeCarson|Carson; Captain Puffy|Puffy; Hbomb94|HBomb ||
    Iskall85; Keralis; Docm77; TheBajanCanadian|Bajan Canadian; Jerome ASF; Zedaph; Lachlan` },

  { kat: "Community", text: "Nenne einen Begriff aus der Minecraft-Community-Sprache.", a: `
    Noob; Griefing|Griefer; Seed; Dirt-Haus|Dirt House; Noob-Hütte|Noob Hut; Mob|Mobs; Skin; Mod|Mods ||
    Speedrun; Hardcore; Mining|Minen; PvP; Parkour; Clutch; Spawnkill|Spawn Camping; Spawnen|Spawn; Dupen|Dupe; Cheater; Herobrine; Texturepack|Resourcepack; Shader|Shaders; Lag|Laggen; Respawn; Loot; Farmen|Farming; Inventar|Inventory ||
    God Bridge|Godbridge; Ninja Bridge|Ninja Bridging; Strip Mining|Stripmining; Branch Mining|Branchmining; X-Ray|Xray; Fly Hack|Flyhack; Trollen|Trolling; Water Clutch|MLG|Wasser-Clutch; Pillaring|Pillar Up; Towern|Towering; AFK; Whitelist; Aw man|Aww man|Creeper Aw Man; Rushen|Rush; Grinden|Grind; Chunk; Modpack; Plugin; Operator; Camper|Camping; Rage Quit; Tryhard; Hotbar; Hitbox; Knockback|Rückstoß; Bridging|Bridgen; Spawn Protection|Spawnschutz; Void|Leere; Mute ||
    Critical|Crit; W-Tap|W Tap; Block Hitting|Blockhit; Jitter Clicking|Jitterclick; Butterfly Clicking; Drag Clicking; CPS|Clicks per second; Aim-Assist|Aimbot; Reach; KillAura; Autoclicker|Auto Clicker; Anticheat; Hacker; Pay to Win|P2W; Cracked; Premium-Account|Premium; Slime Chunk; Spawn Chunks; Teaming|Teamen; Smurf ||
    Rubberbanding|Rubberband; Desync; Hit Select; Hitreg` },

  
  { kat: "Community", text: "Nenne einen Begriff aus dem Minecraft-Speedrunning.", a: `
    Any%; RSG|Random Seed Glitchless; SSG|Set Seed Glitchless; Glitchless; Reset ||
    Blind Travel|Blind; Piglin-Handel|Bartering|Barter; Bastion; Ruined Portal; Stronghold; Dragon Perch|Perch; Bed Bombing|Bed Bomb; Split; Pace; Personal Best|PB; Run|Speedrun; Runner|Speedrunner; Timer; Fortress|Netherfestung; Eye of Ender|Eye Throws|Ender Eyes; RNG|Zufall|Luck ||
    World Record|WR; Triangulation|Triangulieren; Lava Pool; Zero Cycling|Zero Cycle; Mapless; End Entry; IGT|In-Game-Time; RTA|Real Time Attack; All Advancements|AA; Fast Reset; Leaderboard; MCSR Ranked; Blaze Rods|Blaze Rod|Lohenruten; Portal Room; Nether Entry; One Cycle|1 Cycle; LiveSplit|Splits; Strat|Strats; Skip; Clip; 1.16.1; Speedrun.com|SRC ||
    Lava Casting; Boat Clip; Sub 10|Sub-10; Buried Treasure; Boat Eye; Seed Luck; Elo|MCSR Elo; Verified|Verification; Nether Roof; Eye Break|Eye Breaks ||
    Pie Chart|Piechart; Dragon Spawn; Beach Seed` },

  
  
  { kat: "Community", text: "Nenne ein offizielles Minecraft-Spiel oder eine Edition.", a: `
    Java Edition|Java; Bedrock Edition|Bedrock; Minecraft Dungeons|Dungeons; Minecraft Story Mode|Story Mode; Minecraft Legends|Legends; Minecraft Education Edition|Education Edition|Education ||
    Pocket Edition|PE; Minecraft Earth|Earth; Classic|Minecraft Classic; Console Edition|Konsolen-Edition; Windows 10 Edition|Windows Edition; Beta|Minecraft Beta; Alpha|Minecraft Alpha; Xbox 360 Edition; PlayStation 4 Edition|PS4 Edition; Nintendo Switch Edition|Switch Edition ||
    Wii U Edition; PlayStation 3 Edition|PS3 Edition; PlayStation Vita Edition|Vita Edition; New Nintendo 3DS Edition|3DS Edition; Raspberry Pi Edition|Pi Edition; Xbox One Edition; Minecraft Dungeons Arcade; China Edition|Netease Edition; Demo|Demo-Version|Trial; Mobile Edition|Handy-Edition|Minecraft Mobile ||
    Pre-Classic|Preclassic; Infdev; Indev; Story Mode Season Two|Story Mode Staffel 2; Gear VR Edition; Fire TV Edition; Apple TV Edition; Bedrock Preview|Preview; Snapshot; Combat Test; Legacy Console Edition|LCE ||
    RubyDung; Cave Game; Xperia Play Edition; Chromebook Edition|Minecraft Chromebook Edition` },
];
