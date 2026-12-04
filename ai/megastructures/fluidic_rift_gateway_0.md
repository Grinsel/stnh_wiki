# Fluidic Rift Generator

- **Type:** Megastructure
- **ID:** `fluidic_rift_gateway_0`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=fluidic_rift_gateway_0](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=fluidic_rift_gateway_0)

## Description

Exploiting weak points in the dimensional barrier between Fluidic Space and the normal realm to create a link between the two spaces.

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
  - +100 Unity
- **Upkeep:**
  - +20 Energy Credits

## Potential (when it appears as an option)

- Has researched **Fluidic Rift Generator**
- Country flag *"undine_vanguard"* is set

## Possible (conditions to build)

- starbase exists
- **None of these:**
  - Has Megastructure: Transwarp Conduit
  - Has Megastructure: Underspace Corridor
  - Has Megastructure: Fluidic Rift Generator
  - Has Megastructure: Fluidic Rift Gateway
- **The source:**
  - Has researched **Fluidic Rift Generator**

## On Build Complete (what happens when finished)

- Set star flag *"rift_gateway_system"*
- Activate gateway: The source's source

## Upgrade chain and stages

The data has no explicit "upgrade from" link for this entry; these relations are read from its IDs and effects:

- Same series (`fluidic_rift_gateway_N`, usually the construction stages in order): **this entry** (`fluidic_rift_gateway_0`) -> [Fluidic Rift Gateway](https://www.stnewhorizons.org/ai/megastructures/fluidic_rift_gateway_1.md) (`fluidic_rift_gateway_1`)

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `rift_gateway_system`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
