# Ministry of Truth

- **Type:** Building
- **ID:** `holding_propaganda_office`
- **Listed in:** [Buildings > Government](https://www.stnewhorizons.org/ai/buildings/groups/government.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_propaganda_office](https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_propaganda_office)

## Properties

- **Category:** Government (`government`)
- **Build Time:** 480 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Icon:** `holding_propaganda_office`
- **File:** `15_overlord_holdings.txt`

## Description

A ministry overseeing local faiths, news, and political interest groups. With the right prod everything runs a tad smoother.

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

- [Overlord Propagandist](https://www.stnewhorizons.org/ai/jobs/overlord_propagandist.md) (`overlord_propagandist`): +200 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -2

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - The planet -> The owner exists
    - **The planet -> The owner:**
      - Is not a Gestalt Consciousness
  - +200 Overlord Propagandist Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- Requires Overlord DLC
- The planet -> The owner exists
- **The planet -> The owner:**
  - **None of these:**
    - Is an Earth story empire
    - Country flag *"united_federation_of_planets"* is set
    - Country flag *"klingon_empire"* is set
    - Country flag *"the_dominion"* is set
- The owner -> The overlord exists
- **The owner -> The overlord:**
  - **None of these:**
    - Is an Earth story empire
    - Country flag *"united_federation_of_planets"* is set
    - Country flag *"klingon_empire"* is set
    - Country flag *"the_dominion"* is set

## Allow

Conditions that must be met to build it (`allow`):

- The planet exists
- **The planet:**
  - Is the capital world

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
