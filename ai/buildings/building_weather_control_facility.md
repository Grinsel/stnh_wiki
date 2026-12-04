# Climate Control Facility

- **Type:** Building
- **ID:** `building_weather_control_facility`
- **Listed in:** [Buildings > Resource](https://www.stnewhorizons.org/ai/buildings/groups/resource.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_weather_control_facility](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_weather_control_facility)

## Properties

- **Category:** Resource (`resource`)
- **Build Time:** 360 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Building sets:** `government`, `research`, `fortress`, `farming`, `unity`
- **Icon:** `building_weather_control_facility`
- **File:** `STH_event_buildings.txt`

## Description

Amenity Building A weather control system is used to alter a planet's natural weather patterns and local system through a weather control grid that which acts much like a system-wide environmental system. This building is equivalent to a level 1 Amenity Building.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Cosmic Storm Defense](https://www.stnewhorizons.org/ai/tech/tech_engineering_storm_protection.md) (`tech_engineering_storm_protection`)

## Resources

Cost to build, upkeep and production:

- Category: Cosmic Storm Building
- **Cost:**
  - +400 Minerals
- **Upkeep:**
  - +2 Energy Credits

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -2

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The star system:**
      - Star flag *"storm_system"* is set
  - **Modifier:**
    - +1 Miners Minerals Production
    - +1 Farmers Food Production
    - +1 Technician Energy Production

## Potential

Conditions for the building to appear in the build list (`potential`):

- **If the following is true:**
  - **The owner:**
    - Is AI-controlled
- **Then do:**
  - **The star system:**
    - System Has Storm Repelling Tech: **no**

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
