# Unicomplex Section

- **Type:** Megastructure
- **ID:** `STH_unimatrix_finished`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_unimatrix_finished](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_unimatrix_finished)

## Description

A habitable Section which gives millions of Borg space to operate.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 720 days
- **Entity:** `borg_01_unicomplex_entity`
- **Construction entity:** `unimatrix_ambience_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_construction_background`
- **File:** `STH_unicomplex.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +2500 Minerals
  - +250 Alloys

## Possible (conditions to build)

- **The source:**
  - Is Assimilator Tech: **yes**
- **Any one of:**
  - **Count System Planet:**
    - **Where:**
      - Planet class is **Unicomplex Section**
    - Count: fewer than 3
  - **All of:**
    - **Count System Planet:**
      - **Where:**
        - Planet class is **Unicomplex Section**
      - Count: fewer than 5
    - **The source:**
      - Is AI-controlled OR Has Active Tradition: Mega-scale Gravitic Compensators

## On Build Complete (what happens when finished)

- **The source:**
  - Remember this as target *"owner"*
- Remember this as target *"solar_system"*
- **Spawn Planet:**
  - Class: Unicomplex Section
  - Location: Fromfrom
  - `size = 15`
  - **Init Effect:**
    - Clear Deposits: **yes**
    - Remember this as target *"unicomplexSpawn"*
    - Change Pc: Unicomplex Section
    - **Set Planet Entity:**
      - Entity: Orbital Habitat Entity
      - Graphical Culture: Borg 01
    - Set Unicomplex Number Flag: **yes**
    - Set Unicomplex System Number Flag: **yes**
    - Set Unicomplex Name: **yes**
    - **Set Surveyed:**
      - Surveyed: **yes**
      - Surveyor: FROM
    - Transfer ownership to: The source
    - **Create Pop Group:**
      - Species: From.Species
    - Build: **Local Node**
    - Add district: **Drone Hive**
    - Add district: **Energy Node**
    - Build: **Secondary Maturation Chamber**
    - Build: **Fusion Reactors**
    - Show megastructure icon: yes
    - Set Carrier Flag: Megastructure
    - Set Carrier Flag: UnicomplexGreen
    - Set Carrier Flag: Habitat
    - Unicomplex Defense Perimeter: **yes**
    - **Create Ambient Object:**
      - Type: Borg Unimatrix Structure 01 Object
      - Location: Planet
      - **Entity Offset:**
        - `min = 0`
        - `max = 0`
      - **Entity Offset Height:**
        - `min = -20`
        - `max = -20`
      - Entity Face Object: Star
    - Set All Comms Surveyed: **yes**
- **Last Created Ambient Object:**
  - Set Ambient Object Flag: UnicomplexAmbientFor:@Event Target:UnicomplexSpawn
  - Set Ambient Object Flag: UnicomplexGreen
- **Target "unicomplexSpawn":**
  - **Carrier Event:**
    - Id: STH Borg.1008
    - `days = 0`
    - **Scopes:**
      - From: From
- Remove Megastructure: Fromfrom
- **If the following is true:**
  - **None of the following:**
    - **Any System Planet:**
      - Has Carrier Flag: Unicomplex Part 1
- **Then do:**
  - **Spawn Megastructure:**
    - Name: Unicomplex Expansion Location
    - Type: Unfinished Unicomplex Section
    - +0 Orbit Angle
    - +100 Orbit Distance
    - Owner: From
    - Graphical Culture: Fromfrom
    - Planet: Event Target:Solar System.Star
- **Otherwise, if:**
  - **None of the following:**
    - **Any System Planet:**
      - Has Carrier Flag: Unicomplex Part 2
- **Then do:**
  - **Spawn Megastructure:**
    - Name: Unicomplex Expansion Location
    - Type: Unfinished Unicomplex Section
    - +72 Orbit Angle
    - +100 Orbit Distance
    - Owner: From
    - Graphical Culture: Fromfrom
    - Planet: Event Target:Solar System.Star
- **Otherwise, if:**
  - **None of the following:**
    - **Any System Planet:**
      - Has Carrier Flag: Unicomplex Part 3
- **Then do:**
  - **Spawn Megastructure:**
    - Name: Unicomplex Expansion Location
    - Type: Unfinished Unicomplex Section
    - +144 Orbit Angle
    - +100 Orbit Distance
    - Owner: From
    - Graphical Culture: Fromfrom
    - Planet: Event Target:Solar System.Star
- **Otherwise, if:**
  - **None of the following:**
    - **Any System Planet:**
      - Has Carrier Flag: Unicomplex Part 4
- **Then do:**
  - **Spawn Megastructure:**
    - Name: Unicomplex Expansion Location
    - Type: Unfinished Unicomplex Section
    - +216 Orbit Angle
    - +100 Orbit Distance
    - Owner: From
    - Graphical Culture: Fromfrom
    - Planet: Event Target:Solar System.Star
- **Otherwise, if:**
  - **None of the following:**
    - **Any System Planet:**
      - Has Carrier Flag: Unicomplex Part 5
- **Then do:**
  - **Spawn Megastructure:**
    - Name: Unicomplex Expansion Location
    - Type: Unfinished Unicomplex Section
    - +288 Orbit Angle
    - +100 Orbit Distance
    - Owner: From
    - Graphical Culture: Fromfrom
    - Planet: Event Target:Solar System.Star

## 3D Model

The wiki page has a 3D model viewer for this megastructure, with these faction variants:

- `generic`

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `unicomplexAmbientFor:@event_target:unicomplexSpawn`
- `unicomplexGreen`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
