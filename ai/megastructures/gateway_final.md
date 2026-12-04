# gateway_final

- **Type:** Megastructure
- **ID:** `gateway_final`
- **Listed in:** [Megastructures > Vanilla megastructures (hidden by default on the wiki page)](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=gateway_final](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=gateway_final)

Note: the game's localisation gives this entry the name `%N/C%` (a placeholder or text filled in by the game at runtime), which the interactive wiki shows as is; this page uses the ID as its title.

## Stats

- **Origin:** Vanilla Stellaris definition (hidden on the wiki page unless "Show unused" is on)
- **Build Time:** 1800 days
- **Entity:** `gateway_entity`
- **Construction entity:** `construction_platform_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_construction_background`
- **File:** `05_gateways.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Gateways
- **Cost:**
  - +2500 Alloys
  - +6000 Energy Credits

## Potential (when it appears as an option)

- *Never*

## Possible (conditions to build)

- *Never*

## On Build Complete (what happens when finished)

- Activate gateway: The source's source
- **If the following is true:**
  - Active gateways: 1
- **Then do:**
  - **Random Megastructure:**
    - **Where:**
      - Is Megastructure Type: Ruined Gateway
    - Upgrade megastructure to: **%N/C%**
    - Complete the upgrade immediately
- **The source:**

## Upgrade chain and stages

The data has no explicit "upgrade from" link for this entry; these relations are read from its IDs and effects:

- Its completion effects upgrade a megastructure to: [`gateway_restored`](https://www.stnewhorizons.org/ai/megastructures/gateway_restored.md)

## 3D Model

The wiki page has a 3D model viewer for this megastructure, with these faction variants:

- `fluidic`
- `iconian_01`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
