# Reemployment Center

- **Type:** Building
- **ID:** `holding_reemployment_center`
- **Listed in:** [Buildings > Pop Assembly](https://www.stnewhorizons.org/ai/buildings/groups/pop-assembly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_reemployment_center](https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_reemployment_center)

## Properties

- **Category:** Pop Assembly (`pop_assembly`)
- **Build Time:** 360 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Icon:** `building_posthumous_employment_center`
- **File:** `15_overlord_holdings.txt`

## Description

Never leave a resource unexploited, even if that resource is the Subject's dead. With the Reemployment Center, the Overlord can ensure that the Subject's planets are always filled with employees even though the quality of work might vary.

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

- [Overlord Reassigner](https://www.stnewhorizons.org/ai/jobs/overlord_reassigner.md) (`overlord_reassigner`): +100 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -2

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - The planet -> The owner exists
    - **The planet -> The owner:**
      - Is not a Gestalt Consciousness
  - +100 Overlord Reassigner Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- **The owner -> The overlord:**
  - Has valid civic: **Permanent Employment**
- **None of the following:**
  - **The owner:**
    - Has valid civic: **Permanent Employment**
- **The owner:**
  - Is not a Machine Empire

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
