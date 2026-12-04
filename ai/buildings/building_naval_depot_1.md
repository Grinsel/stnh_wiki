# Naval Supply Depot

- **Type:** Building
- **ID:** `building_naval_depot_1`
- **Listed in:** [Buildings > Army](https://www.stnewhorizons.org/ai/buildings/groups/army.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_naval_depot_1](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_naval_depot_1)

## Properties

- **Category:** Army (`army`)
- **Build Time:** 240 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Building sets:** `fortress`, `government`
- **Icon:** `building_naval_depot`
- **File:** `STH_buildings.txt`

## Description

Military Facility Maintaining a large fleet requires logistics. Stores of goods, distributed throughout the realm, are indispensable to the function of a sovereign navy. Naval Supply Depots can only be built on Strategic Location deposits. This building is equivalent to a level 1 Military Facility.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Distributed Fleet Logistics](https://www.stnewhorizons.org/ai/tech/tech_society_distributed_405.md) (`tech_society_distributed_405`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +200 Minerals
- **Upkeep:**
  - +1 Energy Credits

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Commodore](https://www.stnewhorizons.org/ai/jobs/commodore.md) (`commodore`): +50 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -1

## Modifiers

- **Planet Modifier:**
  - +1 Defense Armies
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Does not have a drone authority
  - **Modifier:**
    - +50 Commodore Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- Is the capital world OR Has deposit **Strategic Location**
- **Not:** Has active modifier **Demilitarised Planet**

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
