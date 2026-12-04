# Fluidic Rift Gateway

- **Type:** Megastructure
- **ID:** `fluidic_rift_gateway_1`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=fluidic_rift_gateway_1](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=fluidic_rift_gateway_1)

## Description

The more advanced Fluidic Rift Generator allows for more controlled travel between realms.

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
  - +1 Energy Credits

## Potential (when it appears as an option)

- Has researched **Fluidic Rift Generator**
- Country flag *"undine_vanguard"* is set
- Country flag *"sth_disabled"* is set

## Possible (conditions to build)

- starbase exists
- **None of these:**
  - Has Megastructure: Transwarp Conduit
  - Has Megastructure: Underspace Corridor
- **The source:**
  - Has researched **Advanced Fluidic Rift Generator**

## On Build Complete (what happens when finished)

- Set star flag *"rift_gateway_system"*
- Activate gateway: The source's source

## Upgrade chain and stages

The data has no explicit "upgrade from" link for this entry; these relations are read from its IDs and effects:

- Same series (`fluidic_rift_gateway_N`, usually the construction stages in order): [Fluidic Rift Generator](https://www.stnewhorizons.org/ai/megastructures/fluidic_rift_gateway_0.md) (`fluidic_rift_gateway_0`) -> **this entry** (`fluidic_rift_gateway_1`)

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `rift_gateway_system`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
