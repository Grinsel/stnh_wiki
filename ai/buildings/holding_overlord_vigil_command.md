# Vigil Command

- **Type:** Building
- **ID:** `holding_overlord_vigil_command`
- **Listed in:** [Buildings > Army](https://www.stnewhorizons.org/ai/buildings/groups/army.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_overlord_vigil_command](https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_overlord_vigil_command)

## Properties

- **Category:** Army (`army`)
- **Build Time:** 480 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Icon:** `holding_overlord_vigil_command`
- **File:** `15_overlord_holdings.txt`

## Description

A command center specialized in - and delegated to - calculating the best possible means of increasing defensive measures.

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

- [Overlord Beholder](https://www.stnewhorizons.org/ai/jobs/overlord_beholder.md) (`overlord_beholder`): +100 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -2

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - The planet -> The owner exists
    - **The planet -> The owner:**
      - Is not a Gestalt Consciousness
  - +100 Overlord Beholder Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- Requires Overlord DLC

## Allow

Conditions that must be met to build it (`allow`):

- The planet exists
- **The planet:**
  - Is the capital world
- The planet -> The owner exists
- **The planet -> The owner:**
  - **Is Specialist Subject Type:**
    - Type: Bulwark

## Custom tooltips (2)

Tooltip texts attached to the conditions above (shown in game when a condition applies or fails):

- Allow, failure text: "Can only be built on the capital planet." (`is_capital`)
- Allow, failure text: "Subject must be Bulwark specialist." (`subject_is_bulwark`)

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
