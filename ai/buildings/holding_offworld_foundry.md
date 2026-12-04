# Offworld Foundry

- **Type:** Building
- **ID:** `holding_offworld_foundry`
- **Listed in:** [Buildings > Manufacturing](https://www.stnewhorizons.org/ai/buildings/groups/manufacturing.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_offworld_foundry](https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_offworld_foundry)

## Properties

- **Category:** Manufacturing (`manufacturing`)
- **Build Time:** 480 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Icon:** `holding_offworld_foundry`
- **File:** `15_overlord_holdings.txt`

## Description

Large foundries owned by a foreign empire, siphoning off local resources for the creation of high quality alloys.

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

- [Overlord \[foundry.GetName\]](https://www.stnewhorizons.org/ai/jobs/overlord_metallurgist.md) (`overlord_metallurgist`): +200 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -2

## Modifiers

- **Planet Modifier:**
  - -1.5 Monthly Loyalty
- **Triggered Planet Modifier:**
  - **Potential:**
    - The planet -> The owner exists
    - **The planet -> The owner:**
      - Is not a Gestalt Consciousness
      - Is not Catalytic
  - +200 Overlord Metallurgist Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- Requires Overlord DLC

## Allow

Conditions that must be met to build it (`allow`):

- The planet -> The owner exists
- **The planet -> The owner:**
  - **Is Specialist Subject Type:**
    - Type: Prospectorium

## Custom tooltips (1)

Tooltip texts attached to the conditions above (shown in game when a condition applies or fails):

- Allow, failure text: "Subject must be Prospectorium specialist." (`subject_is_prospectorium`)

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
