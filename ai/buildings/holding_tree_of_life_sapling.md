# Tree of Life Sprout

- **Type:** Building
- **ID:** `holding_tree_of_life_sapling`
- **Listed in:** [Buildings > Resource](https://www.stnewhorizons.org/ai/buildings/groups/resource.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_tree_of_life_sapling](https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_tree_of_life_sapling)

## Properties

- **Category:** Resource (`resource`)
- **Build Time:** 360 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Icon:** `holding_tree_of_life_sapling`
- **File:** `15_overlord_holdings.txt`

## Description

The Overlord has existed with their Tree of Life for so long that they can no longer imagine life without it. Now, they want to share the same opportunity with their vassals.

## Prerequisites

No technology required.

## Resources

Cost to build, upkeep and production:

- Category: Holdings
- **Cost:**
  - +1000 Food

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Overlord Arborist](https://www.stnewhorizons.org/ai/jobs/overlord_arborist.md) (`overlord_arborist`): +1 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Modifies resources (1):**
  - +1 Output of [Food](https://www.stnewhorizons.org/ai/resources/food.md) (`food`) (`planet_farmers_food_produces_add`, planet modifier)

## Modifiers

- **Planet Modifier:**
  - +1 Monthly Loyalty
  - +0.1 Habitability
  - +1 Farmers Food Production
- **Triggered Planet Modifier:**
  - **Potential:**
    - The planet -> The owner exists
    - **The planet -> The owner:**
      - Is not a Gestalt Consciousness
  - +1 Overlord Arborist Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- **The owner -> The overlord:**
  - Has origin **Tree of Life**
- **None of these:**
  - **The owner:**
    - Has origin **Tree of Life**
    - Country Uses Food: **no**
- **None of these:**
  - Planet class is **City-Covered Planet**
  - Planet class is **Class Z (Mechanical)**
  - Planet class is **Ancient Planet**
- Is Artificial: **no**

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
