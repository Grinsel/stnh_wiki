# Borg Transwarp Aperture Hub

- **Type:** Megastructure
- **ID:** `STH_borg_catapult_3`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_borg_catapult_3](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_borg_catapult_3)

## Description

Further infusion of nanites have allowed the creation of a Aperture Hub allowing incursions by drones across the galaxy.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 1800 days
- **Entity:** `borg_catapult_4_entity`
- **Construction entity:** `borg_catapult_4_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_borg_transwarp_background`
- **File:** `STH_borg_catapult.txt`

## Prerequisites (1)

Technologies required:

- [Transwarp Aperture Enhancer](https://www.stnewhorizons.org/ai/tech/tech_physics_borg_aperture.md) (`tech_physics_borg_aperture`)

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +600 Duranium Plates
  - +300 Influence
  - +1000 Alloys
  - +100 Unity
- **Upkeep:**
  - +30 Energy Credits

## Modifiers (effects while it exists)

- **Country Modifier:**
  - -30% Fleet Mia Time Mult
- **Station Modifier:**
  - +25 Catapult Spread Base
  - +1000 Catapult Range Base
  - -50% Quantum Catapult Megastructure Bypass Windup Mult

## Possible (conditions to build)

- **The source:**
  - Has researched **Advanced Starbase Construction Methods**

## On Build Complete (what happens when finished)

- **The source:**
  - Set country flag *"has_built_or_repaired_megastructure"*
  - Trigger event [over.10](https://www.stnewhorizons.org/ai/events/over.10.md)
  - Set country flag *"built_quantum_catapult_site"*
  - Add Seen Bypass Type: Quantum Catapult
- **The source's source:**
  - Activate gateway: This scope

## Upgrade chain and stages

The data has no explicit "upgrade from" link for this entry; these relations are read from its IDs and effects:

- Same series (`STH_borg_catapult_N`, usually the construction stages in order): [Borg Transwarp Aperture Mainframe](https://www.stnewhorizons.org/ai/megastructures/STH_borg_catapult_0.md) (`STH_borg_catapult_0`) -> [Borg Transwarp Aperture I](https://www.stnewhorizons.org/ai/megastructures/STH_borg_catapult_1.md) (`STH_borg_catapult_1`) -> [Borg Transwarp Aperture II](https://www.stnewhorizons.org/ai/megastructures/STH_borg_catapult_2.md) (`STH_borg_catapult_2`) -> **this entry** (`STH_borg_catapult_3`)

## 3D Model

The wiki page has a 3D model viewer for this megastructure, with these faction variants:

- `generic`

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `built_quantum_catapult_site`
- `has_built_or_repaired_megastructure`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
