# Aid Agency

- **Type:** Building
- **ID:** `holding_aid_agency`
- **Listed in:** [Buildings > Amenity](https://www.stnewhorizons.org/ai/buildings/groups/amenity.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_aid_agency](https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_aid_agency)

## Properties

- **Category:** Amenity (`amenity`)
- **Build Time:** 480 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Icon:** `holding_aid_agency`
- **File:** `15_overlord_holdings.txt`

## Description

Agencies founded and staffed by foreign benefactors, bringing some of their culture and knowledge to the planet.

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

- [Aid Worker](https://www.stnewhorizons.org/ai/jobs/aid_worker.md) (`aid_worker`): +200 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -2

## Modifiers

- **Planet Modifier:**
  - +0.5 Monthly Loyalty
- **Triggered Planet Modifier:**
  - **Potential:**
    - The planet -> The owner exists
    - **The planet -> The owner:**
      - Is not a Gestalt Consciousness
  - +200 Aid Worker Jobs

## Allow

Conditions that must be met to build it (`allow`):

- The owner -> The overlord exists
- **The owner -> The overlord:**
  - Is not homicidal
- The owner -> The overlord exists
- **The owner -> The overlord:**
  - **None of these:**
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic

## Custom tooltips (2)

Tooltip texts attached to the conditions above (shown in game when a condition applies or fails):

- Allow, failure text: "Our violent and predatory nature forbids this." (`overlord_is_homicidal`)
- Allow, failure text: "Our empire embraces Xenophobe ideals." (`overlord_is_xenophobe`)

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
