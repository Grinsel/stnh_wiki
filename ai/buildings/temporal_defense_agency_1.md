# Temporal Defense Authority

- **Type:** Building
- **ID:** `temporal_defense_agency_1`
- **Listed in:** [Buildings > Research](groups/research.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=temporal_defense_agency_1](https://www.stnewhorizons.org/economy.html?tab=buildings&select=temporal_defense_agency_1)

## Properties

- **Category:** Research (`research`)
- **Build Time:** 360 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Building sets:** `government`, `research`
- **Icon:** `krenim_defense`
- **File:** `STH_event_buildings.txt`

## Description

Research Facility Temporal Defense Authority is dedicated to investigating time travel and other temporal events. This building is equivalent to a level 4 Research Facility.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Temporal Sensors](../tech/tech_physics_99999.md) (`tech_physics_99999`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +500 Minerals
- **Upkeep:**
  - +10 Energy Credits

## Jobs provided (3)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Physicist](../jobs/researcher_physics.md) (`researcher_physics`): +100 (triggered planet modifier, only while its condition is met)
- [Chemist](../jobs/researcher_engineering.md) (`researcher_engineering`): +100 (triggered planet modifier, only while its condition is met)
- [Soldier](../jobs/soldier.md) (`soldier`): +100 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](../resources/energy.md) (`energy`) -10
- **Modifies resources (2):**
  - +10% Output of [Engineering Research](../resources/engineering_research.md) (`engineering_research`) (`planet_jobs_engineering_research_produces_mult`, planet modifier)
  - +10% Output of [Physics Research](../resources/physics_research.md) (`physics_research`) (`planet_jobs_physics_research_produces_mult`, planet modifier)

## Modifiers

- **Planet Modifier:**
  - +10% Physics Research from Jobs
  - +10% Engineering Research from Jobs
- **Country Modifier:**
  - +75 Naval Capacity
- **Triggered Planet Modifier:**
  - **Modifier:**
    - +100 Researcher Physics Jobs
    - +100 Researcher Engineering Jobs
    - +100 Soldier Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Country flag *"krenim_imperium"* is set
- Is the capital world

---

[Buildings index](index.md) | [All areas](../index.md)
