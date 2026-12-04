# Dyson Sphere Site

- **Type:** Megastructure
- **ID:** `dyson_sphere_0`
- **Listed in:** [Megastructures > Vanilla megastructures (hidden by default on the wiki page)](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=dyson_sphere_0](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=dyson_sphere_0)

## Description

The construction site station serves as the base for the future construction of a Dyson Sphere.

## Stats

- **Origin:** Vanilla Stellaris definition (hidden on the wiki page unless "Show unused" is on)
- **Build Time:** 1800 days
- **Entity:** `construction_platform_entity`
- **Construction entity:** `construction_platform_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_construction_background`
- **File:** `01_dyson_sphere.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +5000 Alloys
  - +300 Unity
- **Upkeep:**
  - +5 Energy Credits

## Potential (when it appears as an option)

- *Never*

## On Build Complete (what happens when finished)

- Set star flag *"dyson_sphere_built"*
- **The source:**
  - Set country flag *"built_dyson_sphere"*
- **Every System Planet:**
  - **Where:**
    - Has active modifier **Terraforming Candidate**
  - Remove modifier **"Terraforming Candidate"**
- **The source's source -> The planet:**
  - **If the following is true:**
    - Has Orbital Station: **yes**
  - **Then do:**
    - **Spaceport:**
      - Dismantle: **yes**

## Upgrade chain and stages

The data has no explicit "upgrade from" link for this entry; these relations are read from its IDs and effects:

- Same series (`dyson_sphere_N`, usually the construction stages in order): **this entry** (`dyson_sphere_0`) -> [`dyson_sphere_1`](https://www.stnewhorizons.org/ai/megastructures/dyson_sphere_1.md) -> [`dyson_sphere_2`](https://www.stnewhorizons.org/ai/megastructures/dyson_sphere_2.md) -> [`dyson_sphere_3`](https://www.stnewhorizons.org/ai/megastructures/dyson_sphere_3.md) -> [`dyson_sphere_4`](https://www.stnewhorizons.org/ai/megastructures/dyson_sphere_4.md) -> [`dyson_sphere_5`](https://www.stnewhorizons.org/ai/megastructures/dyson_sphere_5.md)

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `built_dyson_sphere`
- `dyson_sphere_built`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
