# Hyper Relay

- **Type:** Megastructure
- **ID:** `hyper_relay`
- **Listed in:** [Megastructures > Vanilla megastructures (hidden by default on the wiki page)](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=hyper_relay](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=hyper_relay)

## Description

Though useless on its own, a chain of Hyper Relays allows fast travel between adjacent systems.

## Stats

- **Origin:** Vanilla Stellaris definition (hidden on the wiki page unless "Show unused" is on)
- **Build Time:** 360 days
- **Entity:** `hyper_relay_entity`
- **Construction entity:** `hyper_relay_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_construction_background`
- **File:** `14_hyper_relay.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Hyper Relays
- **Cost:**
  - +500 Alloys
  - +100 Rare Crystals
  - +25 Influence
- **Upkeep:**
  - +2 Energy Credits

## Potential (when it appears as an option)

- *Never*

## Possible (conditions to build)

- starbase exists
- **Any one of:**
  - Is Inside Border: From
  - **All of:**
    - The owner exists
    - **The owner:**
      - Is a subject/vassal
      - **The overlord:**
        - Is the same as The source
- **Any one of:**
  - **None of the following:**
    - **Any System Planet:**
      - **Is Surveyed:**
        - Who: Prev.From
        - Status: **no**
  - **All of:**
    - The owner exists
    - **The owner:**
      - Is a subject/vassal
      - **The overlord:**
        - Is the same as The source
- **None of these:**
  - Has Megastructure: Hyper Relay
  - Has Megastructure: Ruined Hyper Relay
  - Has Megastructure: Hyper Relay

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
