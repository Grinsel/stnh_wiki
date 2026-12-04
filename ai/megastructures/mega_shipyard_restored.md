# Mega Shipyard

- **Type:** Megastructure
- **ID:** `mega_shipyard_restored`
- **Listed in:** [Megastructures > Vanilla megastructures (hidden by default on the wiki page)](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=mega_shipyard_restored](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=mega_shipyard_restored)

## Stats

- **Origin:** Vanilla Stellaris definition (hidden on the wiki page unless "Show unused" is on)
- **Build Time:** 3600 days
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

## Possible (conditions to build)

- **The source:**
  - Has researched **Mega-Engineering**

## On Build Complete (what happens when finished)

- Set star flag *"mega_shipyard_built"*
- **Every System Ambient Object:**
  - Destroy Ambient Object: This
- **The source:**
  - Set country flag *"has_built_or_repaired_megastructure"*

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `has_built_or_repaired_megastructure`
- `mega_shipyard_built`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
