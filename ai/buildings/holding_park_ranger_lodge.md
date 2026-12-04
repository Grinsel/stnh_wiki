# Ranger Lodge

- **Type:** Building
- **ID:** `holding_park_ranger_lodge`
- **Listed in:** [Buildings > Amenity](https://www.stnewhorizons.org/ai/buildings/groups/amenity.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_park_ranger_lodge](https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_park_ranger_lodge)

## Properties

- **Category:** Amenity (`amenity`)
- **Build Time:** 480 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Icon:** `holding_park_ranger_lodge`
- **File:** `15_overlord_holdings.txt`

## Description

The Overlord has an interest in co-existing with nature and wishes to spread this joy to its Vassal. To ensure that there always is at least some nature left to enjoy.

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

- [Overlord Ranger](https://www.stnewhorizons.org/ai/jobs/overlord_ranger.md) (`overlord_ranger`): +100 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -2

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - The planet -> The owner exists
    - **The planet -> The owner:**
      - Is not a Gestalt Consciousness
  - +100 Overlord Ranger Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- **The owner -> The overlord:**
  - Has valid civic: **Environmentalist**
- **None of the following:**
  - **The owner:**
    - Has valid civic: **Environmentalist**
- **None of these:**
  - Planet class is **City-Covered Planet**
  - Planet class is **Hive Planet**
  - Planet class is **Class Z (Mechanical)**
  - Planet class is **Ancient Planet**
- Is Artificial: **no**

## Allow

Conditions that must be met to build it (`allow`):

- **The planet:**
  - **Num Free Districts:**
    - Type: Any
    - Value: more than 0

## Custom tooltips (1)

Tooltip texts attached to the conditions above (shown in game when a condition applies or fails):

- Allow, failure text: "No untouched nature remains on this planet for us to protect." (`no_free_district_for_ranger_lodge`)

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
