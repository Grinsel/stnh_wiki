# Biomatter Harvesting Centre

- **Type:** Building
- **ID:** `building_harvesting_undine_1`
- **Listed in:** [Buildings > Government](groups/government.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_harvesting_undine_1](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_harvesting_undine_1)

## Properties

- **Category:** Government (`government`)
- **Build Time:** 240 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Building sets:** `unity`, `fortress`, `farming`, `government`
- **Icon:** `building_undine_camp`
- **File:** `STH_event_buildings.txt`

## Description

Amenity Building Slaves of the Undine are rounded up and infested at these centres to produce the biomatter required to continue the great purge. This building is equivalent to a level 1 Amenity Building.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Harvest of the Weak](../tech/tech_society_14518.md) (`tech_society_14518`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +500 Minerals
- **Produces:**
  - +8 Unity
  - +5 Food
  - +10 Supplies

## Jobs provided (2)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [The Infested](../jobs/undine_livestock.md) (`undine_livestock`): +5 (planet modifier)
- [Metal Waste](../jobs/undine_organic_battery.md) (`undine_organic_battery`): +5 (planet modifier)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Supplies](../resources/consumer_goods.md) (`consumer_goods`) +10, [Food](../resources/food.md) (`food`) +5, [Unity](../resources/unity.md) (`unity`) +8

## Modifiers

- **Planet Modifier:**
  - -0.15 Biological Pop Happiness
  - +5 Undine Livestock Jobs
  - +5 Undine Organic Battery Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Is Infester: AND Has policy: *"slavery_allowed"*

---

[Buildings index](index.md) | [All areas](../index.md)
