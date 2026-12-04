# Information Broker

- **Type:** Building
- **ID:** `building_information_broker`
- **Listed in:** [Buildings > Amenity](https://www.stnewhorizons.org/ai/buildings/groups/amenity.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_information_broker](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_information_broker)

## Properties

- **Category:** Amenity (`amenity`)
- **Build Time:** 480 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Icon:** `building_illicit_research_labs`
- **File:** `STH_holdings_buildings.txt`

## Description

Criminal Syndicate Information is power, and shadow brokers trade their information for power and wealth. This building is equivalent to a level 1 Criminal Syndicate.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Yridian Research Brokership](https://www.stnewhorizons.org/ai/tech/tech_society_12314.md) (`tech_society_12314`)

## Resources

Cost to build, upkeep and production:

- Category: Corporate Buildings
- **Cost:**
  - +300 Minerals
- **Upkeep:**
  - +2 Energy Credits
- **Produces:**
  - +16 Physics Research
  - +16 Engineering Research
  - +16 Society Research

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Clerk](https://www.stnewhorizons.org/ai/jobs/clerk.md) (`clerk`): +100 (planet modifier)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Engineering Research](https://www.stnewhorizons.org/ai/resources/engineering_research.md) (`engineering_research`) +16, [Physics Research](https://www.stnewhorizons.org/ai/resources/physics_research.md) (`physics_research`) +16, [Society Research](https://www.stnewhorizons.org/ai/resources/society_research.md) (`society_research`) +16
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

- Base priority: 5
- **Less likely (x0.5)** if Has Any Security Buildings:
- **Less likely (x0.1)** if Has Any Secret Security Buildings:

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
