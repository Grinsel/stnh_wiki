# Mega Shipyard

- **Type:** Megastructure
- **ID:** `mega_shipyard_3`
- **Listed in:** [Megastructures > Vanilla megastructures (hidden by default on the wiki page)](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=mega_shipyard_3](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=mega_shipyard_3)

## Description

With a multitude of ship-production berths supplied from a hyper-efficient processing core, the Mega Shipyard's output eclipses that of any other Starbase.

## Stats

- **Origin:** Vanilla Stellaris definition (hidden on the wiki page unless "Show unused" is on)
- **Build Time:** 1800 days
- **Entity:** `mega_shipyard_01_stage_3_entity`
- **Construction entity:** `mega_shipyard_01_stage_3_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_mega_shipyard_background`
- **File:** `11_mega_shipyard.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +10000 Alloys
- **Upkeep:**
  - +40 Energy Credits

## Modifiers (effects while it exists)

- **Country Modifier:**
  - +100% Shipyard Build Speed
- **Station Modifier:**
  - +20 Shipyard Capacity

## On Build Complete (what happens when finished)

- Set star flag *"mega_shipyard_built"*
- **The source:**
  - Set country flag *"has_built_or_repaired_megastructure"*

## Upgrade chain and stages

The data has no explicit "upgrade from" link for this entry; these relations are read from its IDs and effects:

- Same series (`mega_shipyard_N`, usually the construction stages in order): [Mega Shipyard Site](https://www.stnewhorizons.org/ai/megastructures/mega_shipyard_0.md) (`mega_shipyard_0`) -> [Mega Shipyard Framework](https://www.stnewhorizons.org/ai/megastructures/mega_shipyard_1.md) (`mega_shipyard_1`) -> [Mega Shipyard Core](https://www.stnewhorizons.org/ai/megastructures/mega_shipyard_2.md) (`mega_shipyard_2`) -> **this entry** (`mega_shipyard_3`)

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `has_built_or_repaired_megastructure`
- `mega_shipyard_built`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
