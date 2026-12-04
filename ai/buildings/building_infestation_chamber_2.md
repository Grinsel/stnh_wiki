# Undine Infestation Chamber II

- **Type:** Building
- **ID:** `building_infestation_chamber_2`
- **Listed in:** [Buildings > Pop Assembly](https://www.stnewhorizons.org/ai/buildings/groups/pop-assembly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_infestation_chamber_2](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_infestation_chamber_2)

## Properties

- **Category:** Pop Assembly (`pop_assembly`)
- **Build Time:** 400 days
- **Capital building:** No
- **Can be built:** No
- **Can be demolished:** Yes
- **Building sets:** `government`, `fortress`, `urban`
- **Icon:** `building_chamber_of_elevation_2`
- **File:** `STH_event_buildings.txt`

## Description

Unity Building This advanced facility focuses on the development of new biological agents and infiltration protocols. Its automated systems rapidly bio-engineer specialised forms of the Undine, known as 'Infestor Prime', to be more resilient and effective at disrupting and subverting enemy populations. This building is equivalent to a level 6 Unity Building.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Undine Biological Infestation](https://www.stnewhorizons.org/ai/tech/tech_society_biology_14040.md) (`tech_society_biology_14040`)

## Upgraded from

- [Undine Infestation Chamber I](https://www.stnewhorizons.org/ai/buildings/building_infestation_chamber_1.md) (`building_infestation_chamber_1`)

## Upgrade chain (2 levels)

1. [Undine Infestation Chamber I](https://www.stnewhorizons.org/ai/buildings/building_infestation_chamber_1.md) (`building_infestation_chamber_1`)
2. [Undine Infestation Chamber II](https://www.stnewhorizons.org/ai/buildings/building_infestation_chamber_2.md) (`building_infestation_chamber_2`) (this building)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +200 Minerals
- **Upkeep:**
  - +1 Energy Credits

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Undine Infester](https://www.stnewhorizons.org/ai/jobs/undine_infester.md) (`undine_infester`): +1000 (planet modifier)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -1

## Modifiers

- **Planet Modifier:**
  - +10 Stability
  - +1000 Undine Infester Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Country flag *"undine_vanguard"* is set

## Allow

Conditions that must be met to build it (`allow`):

- **Hidden Trigger:**
  - **If the following is true:**
    - **The owner:**
      - Is AI-controlled
  - **Then do:**
    - **Any Owned Species:**
      - Species Can Be Necrophaged: **yes**

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
