# Undine Invasion Pod

- **Type:** Building
- **ID:** `building_naval_HQ_1_undine`
- **Listed in:** [Buildings > Army](https://www.stnewhorizons.org/ai/buildings/groups/army.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_naval_HQ_1_undine](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_naval_HQ_1_undine)

## Properties

- **Category:** Army (`army`)
- **Build Time:** 480 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Building sets:** `government`, `fortress`
- **Icon:** `building_naval_HQ`
- **File:** `STH_buildings.txt`

## Description

Military Facility When the Undine feel that their realm and their biological supremacy are under threat, they assemble a group of warriors ready to eliminate the weak. This building is equivalent to a level 1 Military Facility.

## Prerequisites

No technology required.

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +500 Minerals
- **Produces:**
  - +15 Unity

## Jobs provided (2)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Coordinator](https://www.stnewhorizons.org/ai/jobs/coordinator.md) (`coordinator`): +200 (planet modifier)
- [Undine Caretaker](https://www.stnewhorizons.org/ai/jobs/soldier_UND.md) (`soldier_UND`): +200 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +15

## Modifiers

- **Planet Modifier:**
  - +25 Stability
  - +200 \[coordinator.GetName\] Jobs
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Is Undine Empire: **yes**
  - **Modifier:**
    - +200 Soldier UND Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Is Undine Empire: **yes**
- **Any one of:**
  - **The planet:**
    - Has Carrier Flag: Undine Planet
  - Planet class is **Class BIO (Bio-World)**

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
