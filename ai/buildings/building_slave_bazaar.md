# Slave Bazaar

- **Type:** Building
- **ID:** `building_slave_bazaar`
- **Listed in:** [Buildings > Amenity](https://www.stnewhorizons.org/ai/buildings/groups/amenity.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_slave_bazaar](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_slave_bazaar)

## Properties

- **Category:** Amenity (`amenity`)
- **Build Time:** 480 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Icon:** `building_syndicate_outreach_office`
- **File:** `STH_holdings_buildings.txt`

## Description

Criminal Syndicate Highly illegal on some worlds, the lucrative slave bazaar is large auctioneering area which allows the procurement of individuals who have been sold into indentured slavery. This building is equivalent to a level 1 Criminal Syndicate.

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
- **Produces:**
  - +25 Trained Officers

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Clerk](https://www.stnewhorizons.org/ai/jobs/clerk.md) (`clerk`): +100 (planet modifier)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Trained Officers](https://www.stnewhorizons.org/ai/resources/sr_crew.md) (`sr_crew`) +25
- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -2

## Modifiers

- **Planet Modifier:**
  - +15% Branch Office Value
  - +20 Crime
  - +100 Clerk Jobs
  - +25 Branch Office Criminal Syndicate Value Add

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
