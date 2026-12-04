# Dread Outpost

- **Type:** Building
- **ID:** `holding_dread_outpost`
- **Listed in:** [Buildings > Army](https://www.stnewhorizons.org/ai/buildings/groups/army.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_dread_outpost](https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_dread_outpost)

## Properties

- **Category:** Army (`army`)
- **Build Time:** 480 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Icon:** `building_dread_encampment`
- **File:** `15_overlord_holdings.txt`

## Description

The Dread Outpost is an arcane structure that produces unholy reanimated armies while sending back insidious data to this planet's Overlord.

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

- [Overlord Necromancer](https://www.stnewhorizons.org/ai/jobs/overlord_necromancer.md) (`overlord_necromancer`): +200 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -2

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - The planet -> The owner exists
    - **The planet -> The owner:**
      - Is not a Gestalt Consciousness
  - +200 Overlord Necromancer Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- **The owner -> The overlord:**
  - Has valid civic: **Reanimators**

## Allow

Conditions that must be met to build it (`allow`):

- **The owner:**
  - **None of these:**
    - Has valid civic: **Reanimators**
    - Is a Machine Empire

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
