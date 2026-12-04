# Endgame - The Fluidic Invasion

- **Type:** Event
- **ID:** `STH_caretaker.205`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.205](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.205)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Endgame - The Fluidic Invasion (text key `STH_caretaker.205.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undineBorg1` ([image](https://www.stnewhorizons.org/pictures/undineBorg1.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

Multiple sectors are reporting strange conduits opening up and strange alien vessels coming through, they appear hostile and have powered up their weapons. All available vessels report to your fleet locations, we must defend ourselves.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"endgame_country"*
- Set country flag *"VOY_Endgame_Undine_Fight"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"undine_vanguard"* is set
  - **Declare War:**
    - **Target:** event_target:endgame_country
    - Attacker War Goal: Wg Undine Purge
  - Remember this as target *"undine_endgame"*
  - Activate Crisis Progression: Nemesis Path
  - Set Ai Personality: Became The Crisis
  - Set country flag *"became_the_crisis"*
- **Pick a random system:**
  - **Where:**
    - Star flag *"fluidic_space_5"* is set
  - **Spawn Megastructure:**
    - Name: Central Fluidic Gateway
    - Type: Fluidic Rift Generator
    - Random Pos: **yes**
    - +360 Orbit Angle
    - **Init Effect:**
      - Set Megastructure Flag: Fluidic Rift
      - *@root = true*
      - Remember this as target *"fluidic_rift_undine_home"*
      - Transfer ownership to: Target "undine vanguard"
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
    - Is at peace
  - Join War: Event Target:Endgame Country
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
    - Is at peace
  - Join War: Event Target:Endgame Country
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
    - Is at peace
  - Join War: Event Target:Endgame Country
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
    - Is at peace
  - Join War: Event Target:Endgame Country
- **Pick a random country:**
  - **Where:**
    - Country flag *"ferengi_alliance"* is set
    - Is at peace
  - Join War: Event Target:Endgame Country
- **Pick a random country:**
  - **Where:**
    - Country flag *"gorn_empire"* is set
    - Is at peace
  - Join War: Event Target:Endgame Country
- **Random Galaxy Planet:**
  - **Where:**
    - Is owned by Target "endgame country"
  - **The star system:**
    - **Spawn Megastructure:**
      - Name: Central Fluidic Gateway
      - Type: Fluidic Rift Generator
      - Random Pos: **yes**
      - +360 Orbit Angle
      - **Init Effect:**
        - Set Megastructure Flag: Fluidic Rift UndineSpawn1
        - Remember this as target *"fluidic_rift_undineSpawn1"*
        - Activate gateway: THIS
- **Pick a random owned planet:**
  - **Where:**
    - Is owned by Target "endgame country"
  - Remember this globally as target *"undineSpawnplanet1"*
  - **The star system:**
    - **Spawn Megastructure:**
      - Name: Central Fluidic Gateway
      - Type: Fluidic Rift Generator
      - Random Pos: **yes**
      - +360 Orbit Angle
      - **Init Effect:**
        - Set Megastructure Flag: Fluidic Rift UndineSpawn2
        - Remember this as target *"fluidic_rift_undineSpawn2"*
        - Activate gateway: THIS
- Create Undine Endgame Fleet 1: **yes**
- **Pick a random owned planet:**
  - **Where:**
    - Is owned by Target "endgame country"
  - Remember this globally as target *"undineSpawnplanet2"*
  - **The star system:**
    - **Spawn Megastructure:**
      - Name: Central Fluidic Gateway
      - Type: Fluidic Rift Generator
      - Random Pos: **yes**
      - +360 Orbit Angle
      - **Init Effect:**
        - Set Megastructure Flag: Fluidic Rift UndineSpawn3
        - Remember this as target *"fluidic_rift_undineSpawn3"*
        - Activate gateway: THIS
- Create Undine Endgame Fleet 2: **yes**
- **Random Galaxy Planet:**
  - **Where:**
    - Is owned by Target "endgame country"
  - Remember this globally as target *"undineSpawn3"*
- **Pick a random owned planet:**
  - **Where:**
    - Is owned by Target "endgame country"
  - Remember this globally as target *"undineSpawnplanet3"*
- Create Undine Endgame Fleet 3: **yes**

## Options (3)

1. Battle Stations.
2. Battle Stations.
3. Battle Stations.

## Option 1 of 3: Battle Stations.

Button text key: `STH_caretaker.205.a`

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set

### Effects

- **Create a new leader:**
  - Class: Legendary Leader
  - Species: Event Target:HumanSpecies
  - Name: Kathryn Janeway
  - Gender: Female
  - +42 Set Age
  - +5 Skill
  - Randomize Traits: **no**
  - Background Ethic: Egalitarian
  - Custom Catch Phrase: It's never easy... but if we turn our backs on our principles we stop being human.
  - Custom Description: Admiral Janeway, born Bloomington, Indiana, Earth was a principle and dedicated Starfleet Captain, who travelled the galaxy to get her crew home safely.
  - Background Planet: Event Target:EarthPlanet
  - **Traits:**
    - Trait: Elite Admiral
    - Trait: Scout
    - Trait: Intrepid Leader
  - **Effect:**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"kathrynJaneway"*
    - Change Leader Portrait: Kathryn Janeway
    - Change Background Job: Chief Science Officer
    - **If the following is true:**
      - Is Tng Era: **no**
    - **Then do:**
      - **Change Leader Birthday:**
        - BIRTHDAY: 2336
    - **If the following is true:**
      - Is Tng Era: **yes**
    - **Then do:**
      - **Change Leader Birthday2:**
        - BIRTHDAY: 2336
- **The newly created leader:**
  - Remember this as target *"intrepidAdmiral_returned"*
- Spawn Hero Ship VOY FED RET: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_caretaker.2000](https://www.stnewhorizons.org/ai/events/STH_caretaker.2000.md) after 600 days (random delay up to 30 days)
- **The newly created fleet:**
  - Transfer ownership to: The root scope -> The owner
  - **Set Location:**
    - **Target:** root.capital_scope
    - +100 Distance
    - Angle:
  - Assign leader: Target "intrepidAdmiral returned"
  - Set fleet flag *"voyager"*

### Triggers events

- [`STH_caretaker.2000`](https://www.stnewhorizons.org/ai/events/STH_caretaker.2000.md)

### Flags set

`fixPortrait`, `kathrynJaneway`, `voyager`

## Option 2 of 3: Battle Stations.

Button text key: `STH_caretaker.205.a`

### Shows if

The option is only shown if:

- Country flag *"cardassian_union"* is set

### Effects

- **Create a new leader:**
  - Class: Legendary Leader
  - Species: Event Target:CardassianSpecies
  - Name: Aman Evek
  - Gender: Male
  - +45 Set Age
  - +5 Skill
  - **Traits:**
    - Trait: Unyielding
    - Trait: Resilient
    - Trait: Intrepid Leader
  - **Effect:**
    - Recruitable: **no**
    - Recruitable: **yes**
    - Set leader flag *"amanevek"*
    - Hero Recruit Message: **yes**
- **The newly created leader:**
  - Remember this as target *"intrepidAdmiral_card"*
- Spawn Hero Ship VOY FED CARD RET: **yes**
- **The newly created fleet:**
  - Transfer ownership to: The root scope -> The owner
  - **Set Location:**
    - **Target:** root.capital_scope
    - +100 Distance
    - Angle:
  - Assign leader: Target "intrepidAdmiral card"
  - Set fleet flag *"vetar"*

### Flags set

`amanevek`, `vetar`

## Option 3 of 3: Battle Stations.

Button text key: `STH_caretaker.205.a`

### Shows if

The option is only shown if:

- Country flag *"romulan_star_empire"* is set

### Effects

- **Create a new leader:**
  - Class: Legendary Leader
  - Species: Event Target:RomulanSpecies
  - Name: Idrys Rekhar
  - Gender: Female
  - +28 Set Age
  - +5 Skill
  - **Traits:**
    - Trait: Meticulous
    - Trait: Tal Shiar Operative
    - Trait: Intrepid Leader
  - **Effect:**
    - Recruitable: **no**
    - Recruitable: **yes**
    - Set leader flag *"rekhar"*
    - Hero Recruit Message: **yes**
- **The newly created leader:**
  - Remember this as target *"intrepidAdmiral_rom_ret"*
- Spawn Hero Ship VOY ROM RET: **yes**
- **The newly created fleet:**
  - Transfer ownership to: The root scope -> The owner
  - **Set Location:**
    - **Target:** root.capital_scope
    - +100 Distance
    - Angle:
  - Assign leader: Target "intrepidAdmiral rom ret"
  - Set fleet flag *"havra"*

### Flags set

`havra`, `rekhar`

## Triggered By (1)

Events that fire this event:

- [Endgame - Victory](https://www.stnewhorizons.org/ai/events/STH_caretaker.208.md) (`STH_caretaker.208`) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_caretaker.2000`](https://www.stnewhorizons.org/ai/events/STH_caretaker.2000.md) - from option 1

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 18.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](https://www.stnewhorizons.org/ai/events/STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](https://www.stnewhorizons.org/ai/events/STH_caretaker.16.md) (`STH_caretaker.16`)
- depth 7: [`STH_caretaker.21`](https://www.stnewhorizons.org/ai/events/STH_caretaker.21.md)
- depth 8: [Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_caretaker.1000.md) (`STH_caretaker.1000`)
- depth 9: [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.102.md) (`STH_caretaker.102`)
- depth 10: [Cold Fires - The Ocampa](https://www.stnewhorizons.org/ai/events/STH_caretaker.103.md) (`STH_caretaker.103`)
- depth 11: [Cold Fires - The Meeting](https://www.stnewhorizons.org/ai/events/STH_caretaker.104.md) (`STH_caretaker.104`)
- depth 12: [The Second Caretaker](https://www.stnewhorizons.org/ai/events/STH_caretaker.105.md) (`STH_caretaker.105`)
- depth 13: [`STH_caretaker.111`](https://www.stnewhorizons.org/ai/events/STH_caretaker.111.md)
- depth 14: [Cold Fires - Time to Go Home](https://www.stnewhorizons.org/ai/events/STH_caretaker.112.md) (`STH_caretaker.112`)
- depth 15: [The Endgame](https://www.stnewhorizons.org/ai/events/STH_caretaker.1005.md) (`STH_caretaker.1005`)
- depth 16: [The Endgame - Home](https://www.stnewhorizons.org/ai/events/STH_caretaker.1006.md) (`STH_caretaker.1006`)
- depth 17: [`STH_caretaker.2000`](https://www.stnewhorizons.org/ai/events/STH_caretaker.2000.md)
- depth 18: [Endgame - The Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_caretaker.205.md) (`STH_caretaker.205`) <- **this event**

## Flags set by this event

`amanevek`, `became_the_crisis`, `fixPortrait`, `fluidic_rift`, `fluidic_rift_undineSpawn1`, `fluidic_rift_undineSpawn2`, `fluidic_rift_undineSpawn3`, `havra`, `kathrynJaneway`, `rekhar`, `vetar`, `VOY_Endgame_Undine_Fight`, `voyager`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
