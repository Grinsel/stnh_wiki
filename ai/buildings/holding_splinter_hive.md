# Splinter Hive

- **Type:** Building
- **ID:** `holding_splinter_hive`
- **Listed in:** [Buildings > Pop Assembly](https://www.stnewhorizons.org/ai/buildings/groups/pop-assembly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_splinter_hive](https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_splinter_hive)

## Properties

- **Category:** Pop Assembly (`pop_assembly`)
- **Build Time:** 480 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Icon:** `holding_splinter_hive`
- **File:** `15_overlord_holdings.txt`

## Description

A large biomass producing new workers for the hive. Though it stands apart from the original hive, it is still connected to the neural network.

## Prerequisites

No technology required.

## Resources

Cost to build, upkeep and production:

- Category: Holdings
- **Cost:**
  - +400 Minerals
- **Upkeep:**
  - +2 Energy Credits

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Overlord Breeder](https://www.stnewhorizons.org/ai/jobs/overlord_breeder.md) (`overlord_breeder`): +100 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -2

## Modifiers

- **Planet Modifier:**
  - -2 Monthly Loyalty
- **Triggered Planet Modifier:**
  - **Potential:**
    - The planet -> The owner exists
    - **The planet -> The owner:**
      - Is not a Gestalt Consciousness
  - +100 Overlord Breeder Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- **The owner -> The overlord:**
  - Is a Hive Mind
- Requires Overlord DLC

## Allow

Conditions that must be met to build it (`allow`):

- **The planet:**
  - **Num Free Districts:**
    - Type: Any
    - Value: more than 0
- **The planet:**
  - Pops on planet: at least 2500

## Custom tooltips (1)

Tooltip texts attached to the conditions above (shown in game when a condition applies or fails):

- Allow, failure text: "No free district on this planet for our expansive spawning complex." (`no_free_district_for_splinter_hive`)

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
