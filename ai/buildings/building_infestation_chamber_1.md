# Undine Infestation Chamber I

- **Type:** Building
- **ID:** `building_infestation_chamber_1`
- **Listed in:** [Buildings > Pop Assembly](https://www.stnewhorizons.org/ai/buildings/groups/pop-assembly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_infestation_chamber_1](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_infestation_chamber_1)

## Properties

- **Category:** Pop Assembly (`pop_assembly`)
- **Build Time:** 350 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Building sets:** `government`, `fortress`, `urban`
- **Icon:** `building_chamber_of_elevation_1`
- **File:** `STH_event_buildings.txt`

## Description

Unity Building This mass conversion centre is a critical hub for the Undine's ongoing infestation efforts. It converts raw organic and inorganic planetary matter into the bio-engineered resources needed to sustain and deploy new Undine Infestors. This building is equivalent to a level 1 Unity Building.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Bio-World Creation](https://www.stnewhorizons.org/ai/tech/tech_society_14048.md) (`tech_society_14048`)

## Upgrades To

- [Undine Infestation Chamber II](https://www.stnewhorizons.org/ai/buildings/building_infestation_chamber_2.md) (`building_infestation_chamber_2`)

## Upgrade chain (2 levels)

1. [Undine Infestation Chamber I](https://www.stnewhorizons.org/ai/buildings/building_infestation_chamber_1.md) (`building_infestation_chamber_1`) (this building)
2. [Undine Infestation Chamber II](https://www.stnewhorizons.org/ai/buildings/building_infestation_chamber_2.md) (`building_infestation_chamber_2`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +150 Minerals
- **Upkeep:**
  - +1 Energy Credits

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Undine Infester](https://www.stnewhorizons.org/ai/jobs/undine_infester.md) (`undine_infester`): +300 (planet modifier)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -1

## Modifiers

- **Planet Modifier:**
  - +5 Stability
  - +300 Undine Infester Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Is Infester: **yes**
  - Has trait **Supreme Biology**

## Allow

Conditions that must be met to build it (`allow`):

- **Not:** Has active modifier **Stellar Culture Shock**
- **None of these:**
  - Planet class is **Hive Planet**
  - Planet class is **Class Z (Mechanical)**
- **Hidden Trigger:**
  - **If the following is true:**
    - **The owner:**
      - Is AI-controlled
  - **Then do:**
    - **Any Owned Species:**
      - Species Can Be Infested: **yes**

## Custom tooltips (1)

Tooltip texts attached to the conditions above (shown in game when a condition applies or fails):

- Allow, failure text: "Planet is not experiencing Stellar Culture Shock" (`NO_CULTURE_SHOCK`)

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
