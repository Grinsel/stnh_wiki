# Labour Camp

- **Type:** Building
- **ID:** `building_labor_camp_1`
- **Listed in:** [Buildings > Government](https://www.stnewhorizons.org/ai/buildings/groups/government.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_labor_camp_1](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_labor_camp_1)

## Properties

- **Category:** Government (`government`)
- **Build Time:** 240 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Building sets:** `fortress`, `urban`, `trade`, `embassy`
- **Icon:** `building_labor_camp`
- **File:** `STH_buildings.txt`

## Description

Government Facility Labour Camps are facilities where prisoners are forced to perform labour, usually under threat of torture or other physical harm. Conditions in the camps are often brutal and hostile, but collaborators help keep them in line. This building is equivalent to a level 1 Government Facility.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Labour Camps](https://www.stnewhorizons.org/ai/tech/tech_society_12541.md) (`tech_society_12541`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +500 Minerals

## Jobs provided (2)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Labour Camp Warden](https://www.stnewhorizons.org/ai/jobs/slave_camp.md) (`slave_camp`): +100 (planet modifier)
- [Security Officer](https://www.stnewhorizons.org/ai/jobs/enforcer.md) (`enforcer`): +200 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Modifies resources (1):**
  - +5 Output of [Minerals](https://www.stnewhorizons.org/ai/resources/minerals.md) (`minerals`) (`country_minerals_produces_add`, country modifier)

## Modifiers

- **Planet Modifier:**
  - -0.05 Biological Pop Happiness
  - +100 Slave Camp Jobs
  - +5% Pop Slave Bonus Workforce Mult
  - -0.25 Pop Cat Slave Political Power
  - -50% Immigration Pull
- **Country Modifier:**
  - +5 Minerals Production
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Has Active Tradition: Under the guards whip
  - **Modifier:**
    - +200 Enforcer Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Has policy: *"slavery_allowed"*
- Non Standard Non Industrial Capitals: **no**

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
