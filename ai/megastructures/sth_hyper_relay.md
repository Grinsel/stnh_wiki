# Space Traffic Control Relay

- **Type:** Megastructure
- **ID:** `sth_hyper_relay`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=sth_hyper_relay](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=sth_hyper_relay)

## Description

The planetary system space traffic control centre manages warp traffic into and out of the system providing faster and more efficient travel between aligned worlds.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 900 days
- **Entity:** `mining_station_entity`
- **Construction entity:** `mining_station_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_sth_hyper_relay_background`
- **File:** `STH_gateways.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Hyper Relays
- **Cost:**
  - +900 Alloys
  - +150 Dilithium
  - +50 Influence
- **Upkeep:**
  - +4 Energy Credits

## Potential (when it appears as an option)

- Is player-controlled
- Has researched **Large Scale Space Manufacturing**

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
  - Has Megastructure: Space Traffic Control Relay
  - Has Megastructure: Transwarp Conduit
  - Has Megastructure: Underspace Corridor
  - Has Megastructure: Fluidic Rift Generator
  - Has Megastructure: Fluidic Rift Gateway
  - Has Megastructure: Iconian Orbital Gateway

## On Build Complete (what happens when finished)

- Activate gateway: The source's source

## 3D Model

The wiki page has a 3D model viewer for this megastructure, with these faction variants:

- `ancient_drone_01`
- `borg_01`
- `borg_02`
- `borg_blue_01`
- `borg_orange_01`
- `borg_purple_01`
- `borg_red_01`
- `borg_yellow_01`
- `cardassian_01`
- `confederation`
- `federation`
- `ferengi_01`
- `generic_02`
- `generic_05`
- `hirogen_01`
- `klingon`
- `miradorn_01`
- `nausicaan_01`
- `romulan`
- `sona_01`
- `suliban_01`
- `talaxian_01`
- `terran`
- `undine_01`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
