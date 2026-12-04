# Campus Complex

- **Type:** Building
- **ID:** `building_university_capital_3`
- **Listed in:** [Buildings > Government](groups/government.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_university_capital_3](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_university_capital_3)

## Properties

- **Category:** Government (`government`)
- **Build Time:** 480 days
- **Capital building:** Yes
- **Can be built:** No
- **Can be demolished:** No
- **Building sets:** `government`
- **Icon:** `building_university_capital_2`
- **File:** `STH_capital_buildings.txt`

## Description

Capitol Building Controlling the free flow and access of information throughout the university campuses requires a large capital which is also capable of handling the massive computations of the researchers. This building is equivalent to a level 3 Capital Facility.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Streamlined Planetary Bureaucracy](../tech/tech_society_21201.md) (`tech_society_21201`)

## Upgrades To

- [Campus Capital](building_university_capital_4.md) (`building_university_capital_4`)

## Upgraded from

- [Campus Centre](building_university_capital_2.md) (`building_university_capital_2`)

## Upgrade chain (4 levels)

1. [Campus Centre](building_university_capital_2.md) (`building_university_capital_2`)
2. [Campus Complex](building_university_capital_3.md) (`building_university_capital_3`) (this building)
3. [Campus Capital](building_university_capital_4.md) (`building_university_capital_4`)
4. [Campus Nexus](building_university_capital_5.md) (`building_university_capital_5`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +500 Minerals
- **Upkeep:**
  - +3 Energy Credits

## Jobs provided (4)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Head Researcher](../jobs/head_researcher.md) (`head_researcher`): +100 (planet modifier)
- [Physicist](../jobs/researcher_physics.md) (`researcher_physics`): +200 (planet modifier)
- [Biologist](../jobs/researcher_society.md) (`researcher_society`): +200 (planet modifier)
- [Chemist](../jobs/researcher_engineering.md) (`researcher_engineering`): +200 (planet modifier)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](../resources/energy.md) (`energy`) -3

## Modifiers

- **Planet Modifier:**
  - +600 Housing
  - +4500 Amenities
  - +100 Head Researcher Jobs
  - +3 Branch Office Target Max Buildings Add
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

## Allow

Conditions that must be met to build it (`allow`):

- Sapient Pops $OPERATION$ $NUM|Y$: at least 1500

---

[Buildings index](index.md) | [All areas](../index.md)
