# Mega Shipyard Site

- **Type:** Megastructure
- **ID:** `mega_shipyard_0`
- **Listed in:** [Megastructures > Vanilla megastructures (hidden by default on the wiki page)](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=mega_shipyard_0](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=mega_shipyard_0)

## Description

The construction site station serves as the base for the future construction of a Mega Shipyard.

## Stats

- **Origin:** Vanilla Stellaris definition (hidden on the wiki page unless "Show unused" is on)
- **Build Time:** 1800 days
- **Entity:** `construction_platform_entity`
- **Construction entity:** `construction_platform_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_construction_background`
- **File:** `11_mega_shipyard.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +3000 Alloys
- **Upkeep:**
  - +5 Energy Credits

## Potential (when it appears as an option)

- *Never*

## Possible (conditions to build)

- starbase exists
- Is Inside Border: From
- **The source:**
  - **Not:** Country flag *"built_mega_shipyard_site"* is set
- **None of the following:**
  - **Any System Planet:**
    - **Is Surveyed:**
      - Who: Prev.From
      - Status: **no**
- **None of the following:**
  - Star class is **Black Hole**
  - Star class is **Neutron Star**
  - Star class is **Pulsar**
- **None of these:**
  - Star class is **Binary Stars**
  - Star class is **Binary Stars**
  - Star class is **Binary Stars**
  - Star class is **Binary Stars**
  - Star class is **Binary Stars**
  - Star class is **Binary Stars**
  - Star class is **Binary Stars**
  - Star class is **Binary Stars**
  - Star class is **Binary Stars**
  - Star class is **Binary Stars**
  - Star class is **Trinary Stars**
  - Star class is **Trinary Stars**
  - Star class is **Trinary Stars**
  - Star class is **Trinary Stars**
- Has No Non Gate Megastructure: **yes**

## On Build Complete (what happens when finished)

- **The source:**
  - Set country flag *"built_mega_shipyard_site"*

## Upgrade chain and stages

The data has no explicit "upgrade from" link for this entry; these relations are read from its IDs and effects:

- Same series (`mega_shipyard_N`, usually the construction stages in order): **this entry** (`mega_shipyard_0`) -> [Mega Shipyard Framework](https://www.stnewhorizons.org/ai/megastructures/mega_shipyard_1.md) (`mega_shipyard_1`) -> [Mega Shipyard Core](https://www.stnewhorizons.org/ai/megastructures/mega_shipyard_2.md) (`mega_shipyard_2`) -> [Mega Shipyard](https://www.stnewhorizons.org/ai/megastructures/mega_shipyard_3.md) (`mega_shipyard_3`)

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `built_mega_shipyard_site`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
