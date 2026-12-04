# Pirate Haven

- **Type:** Building
- **ID:** `building_pirate_haven`
- **Listed in:** [Buildings > Amenity](https://www.stnewhorizons.org/ai/buildings/groups/amenity.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_pirate_haven](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_pirate_haven)

## Properties

- **Category:** Amenity (`amenity`)
- **Build Time:** 480 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Icon:** `building_pirate_haven`
- **File:** `STH_holdings_buildings.txt`

## Description

Criminal Syndicate Selling the goods procured by piracy is just one of the services offered at this 'freeport'. With no questions asked, and no taxes paid, this is a haven for smugglers and pirates alike. This building is equivalent to a level 1 Criminal Syndicate.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Orion Commodity Standards](https://www.stnewhorizons.org/ai/tech/tech_society_12312.md) (`tech_society_12312`)

## Resources

Cost to build, upkeep and production:

- Category: Corporate Buildings
- **Cost:**
  - +300 Minerals
- **Upkeep:**
  - +2 Energy Credits

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Soldier](https://www.stnewhorizons.org/ai/jobs/soldier.md) (`soldier`): +300 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -2

## Modifiers

- **Planet Modifier:**
  - +15% Branch Office Value
  - +30 Crime
  - +25 Branch Office Criminal Syndicate Value Add
- **Country Modifier:**
  - +15 Naval Capacity
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Does not have a drone authority
  - **Modifier:**
    - +300 Soldier Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- Corporate Branch Office: **yes**
- **Branch Office Owner:**
  - Is a Criminal Syndicate
- Is M Class: **yes**
- **Not:** Has active modifier **Federation Aid Provided**

## AI weight

How strongly the AI prefers to build it:

- Base priority: 1
- **Less likely (x0.5)** if Has Any Security Buildings:
- **Less likely (x0.1)** if Has Any Secret Security Buildings:

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
