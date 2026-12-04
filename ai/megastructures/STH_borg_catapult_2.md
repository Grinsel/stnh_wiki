# Borg Transwarp Aperture II

- **Type:** Megastructure
- **ID:** `STH_borg_catapult_2`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_borg_catapult_2](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_borg_catapult_2)

## Description

Increased power modulation and transwarp calculations has created a more stable Transwarp Aperture for more efficent travel.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 1800 days
- **Entity:** `borg_catapult_3_entity`
- **Construction entity:** `borg_catapult_3_entity`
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
  - +700 Alloys
- **Upkeep:**
  - +20 Energy Credits

## Modifiers (effects while it exists)

- **Country Modifier:**
  - -20% Fleet Mia Time Mult
- **Station Modifier:**
  - +30 Catapult Spread Base
  - +500 Catapult Range Base
  - -25% Quantum Catapult Megastructure Bypass Windup Mult

## Possible (conditions to build)

- **The source:**
  - Has researched **Planetary Scale Construction**

## On Build Complete (what happens when finished)

- **The source:**
  - Trigger event [over.5](https://www.stnewhorizons.org/ai/events/over.5.md)
  - Set country flag *"built_quantum_catapult_site"*
  - Add Seen Bypass Type: Quantum Catapult
- **The source's source:**
  - Activate gateway: This scope

## Upgrade chain and stages

The data has no explicit "upgrade from" link for this entry; these relations are read from its IDs and effects:

- Same series (`STH_borg_catapult_N`, usually the construction stages in order): [Borg Transwarp Aperture Mainframe](https://www.stnewhorizons.org/ai/megastructures/STH_borg_catapult_0.md) (`STH_borg_catapult_0`) -> [Borg Transwarp Aperture I](https://www.stnewhorizons.org/ai/megastructures/STH_borg_catapult_1.md) (`STH_borg_catapult_1`) -> **this entry** (`STH_borg_catapult_2`) -> [Borg Transwarp Aperture Hub](https://www.stnewhorizons.org/ai/megastructures/STH_borg_catapult_3.md) (`STH_borg_catapult_3`)

## 3D Model

The wiki page has a 3D model viewer for this megastructure, with these faction variants:

- `generic`

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `built_quantum_catapult_site`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
