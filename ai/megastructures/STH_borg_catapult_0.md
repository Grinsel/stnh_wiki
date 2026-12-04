# Borg Transwarp Aperture Mainframe

- **Type:** Megastructure
- **ID:** `STH_borg_catapult_0`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_borg_catapult_0](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_borg_catapult_0)

## Description

Assimilation of various technologies have allowed the collective to refine their transwarp hubs into a working catapult capable of moving drones across the galaxy at pace.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 1000 days
- **Entity:** `borg_catapult_1_entity`
- **Construction entity:** `borg_catapult_1_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_borg_transwarp_background`
- **File:** `STH_borg_catapult.txt`

## Prerequisites (1)

Technologies required:

- [Transwarp Aperture Enhancer](https://www.stnewhorizons.org/ai/tech/tech_physics_borg_aperture.md) (`tech_physics_borg_aperture`)

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +500 Duranium Plates
  - +300 Influence
- **Upkeep:**
  - +5 Energy Credits

## Modifiers (effects while it exists)

- **Country Modifier:**
  - -10% Fleet Mia Time Mult
- **Station Modifier:**
  - +60 Catapult Spread Base
  - +250 Catapult Range Base
  - +0% Quantum Catapult Megastructure Bypass Windup Mult

## Potential (when it appears as an option)

- Is Assimilator Tech: **yes**
- Has researched **Transwarp Aperture Enhancer**

## Possible (conditions to build)

- starbase exists
- Is Inside Border: From
- **None of these:**
  - Has Megastructure: Transwarp Conduit
  - Has Megastructure: Underspace Corridor
  - Has Megastructure: Borg Transwarp Aperture Mainframe
  - Has Megastructure: Borg Transwarp Aperture I
  - Has Megastructure: Borg Transwarp Aperture II
  - Has Megastructure: Borg Transwarp Aperture Hub
- **None of the following:**
  - **Any System Planet:**
    - **Is Surveyed:**
      - Who: Prev.From
      - Status: **no**

## On Build Complete (what happens when finished)

- **The source:**
  - Set country flag *"built_quantum_catapult_site"*
  - Add Seen Bypass Type: Quantum Catapult
- **The source's source:**
  - Activate gateway: This scope
- **The source's source -> The planet:**
  - **If the following is true:**
    - Has Orbital Station: **yes**
  - **Then do:**
    - **Spaceport:**
      - Dismantle: **yes**
  - Apply modifier **"Has Megastructure"** for -1 days

## Upgrade chain and stages

The data has no explicit "upgrade from" link for this entry; these relations are read from its IDs and effects:

- Same series (`STH_borg_catapult_N`, usually the construction stages in order): **this entry** (`STH_borg_catapult_0`) -> [Borg Transwarp Aperture I](https://www.stnewhorizons.org/ai/megastructures/STH_borg_catapult_1.md) (`STH_borg_catapult_1`) -> [Borg Transwarp Aperture II](https://www.stnewhorizons.org/ai/megastructures/STH_borg_catapult_2.md) (`STH_borg_catapult_2`) -> [Borg Transwarp Aperture Hub](https://www.stnewhorizons.org/ai/megastructures/STH_borg_catapult_3.md) (`STH_borg_catapult_3`)

## 3D Model

The wiki page has a 3D model viewer for this megastructure, with these faction variants:

- `generic`

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `built_quantum_catapult_site`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
