# Gateway Closure Project

- **Type:** Megastructure
- **ID:** `sth_closure_gateway_0`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=sth_closure_gateway_0](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=sth_closure_gateway_0)

## Description

Closing down these gateways that allow our enemies access deep into our territory is vital for the defense of our borders.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 2040 days
- **Entity:** `dust_nebula_8472_entity_medium`
- **Construction entity:** `portal_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_construction_background`
- **File:** `STH_gateways.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +300 Duranium Plates
  - +300 Unity
  - +1000 Minerals
  - +1000 Energy Credits

## Potential (when it appears as an option)

- Has researched **Gateway Closure Technology**
- Has researched **Gateway Closure Technology** OR Has Established Contact: Event Target:Undine Vanguard OR Has Established Contact: Event Target:BorgCollective

## Possible (conditions to build)

- Has Megastructure: Transwarp Conduit OR Has Megastructure: Underspace Corridor OR Has Megastructure: Fluidic Rift Generator OR Has Megastructure: Fluidic Rift Gateway
- **The source:**
  - Has researched **Gateway Closure Technology**

## On Build Complete (what happens when finished)

- Remove Megastructure: Fromfrom
- Remove star flag *"rift_gateway_system"*
- **The star system:**
  - **Every System Megastructure:**
    - **Where:**
      - Is Megastructure Type: Transwarp Conduit OR Is Megastructure Type: Underspace Corridor OR Is Megastructure Type: Fluidic Rift Generator OR Is Megastructure Type: Fluidic Rift Gateway
    - Delete Megastructure: THIS

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
