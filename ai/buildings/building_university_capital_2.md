# Campus Centre

- **Type:** Building
- **ID:** `building_university_capital_2`
- **Listed in:** [Buildings > Government](groups/government.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_university_capital_2](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_university_capital_2)

## Properties

- **Category:** Government (`government`)
- **Capital building:** Yes
- **Can be built:** No
- **Can be demolished:** No
- **Building sets:** `government`
- **Icon:** `building_university_capital_2`
- **File:** `STH_capital_buildings.txt`

## Description

Capitol Building Controlling the free flow and access of information throughout the university campuses requires a large capital which is capable of handling the gathering of the best minds on the planet. This building is equivalent to a level 2 Capital Facility.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [University Planet](../tech/tech_society_biology_1050.md) (`tech_society_biology_1050`)

## Upgrades To

- [Campus Complex](building_university_capital_3.md) (`building_university_capital_3`)

## Upgrade chain (4 levels)

1. [Campus Centre](building_university_capital_2.md) (`building_university_capital_2`) (this building)
2. [Campus Complex](building_university_capital_3.md) (`building_university_capital_3`)
3. [Campus Capital](building_university_capital_4.md) (`building_university_capital_4`)
4. [Campus Nexus](building_university_capital_5.md) (`building_university_capital_5`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Upkeep:**
  - +1 Energy Credits

## Jobs provided (4)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Head Researcher](../jobs/head_researcher.md) (`head_researcher`): +100 (planet modifier)
- [Physicist](../jobs/researcher_physics.md) (`researcher_physics`): +200 (planet modifier)
- [Biologist](../jobs/researcher_society.md) (`researcher_society`): +200 (planet modifier)
- [Chemist](../jobs/researcher_engineering.md) (`researcher_engineering`): +200 (planet modifier)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](../resources/energy.md) (`energy`) -1

## Modifiers

- **Planet Modifier:**
  - +600 Housing
  - +3000 Amenities
  - +100 Head Researcher Jobs
  - +2 Branch Office Target Max Buildings Add
  - +200 Researcher Physics Jobs
  - +200 Researcher Society Jobs
  - +200 Researcher Engineering Jobs
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Country flag *"sth_has_tech_society_16000"* is set
  - **Modifier:**
    - +1 Max Districts

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Does not have a drone authority
- Has active modifier **University Planet**

---

[Buildings index](index.md) | [All areas](../index.md)
