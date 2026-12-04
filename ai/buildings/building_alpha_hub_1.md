# Uplink Node

- **Type:** Building
- **ID:** `building_alpha_hub_1`
- **Listed in:** [Buildings > Unity](https://www.stnewhorizons.org/ai/buildings/groups/unity.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_alpha_hub_1](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_alpha_hub_1)

## Properties

- **Category:** Unity (`unity`)
- **Build Time:** 120 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Building sets:** `government`, `unity`
- **Icon:** `building_autochthon_monument`
- **File:** `STH_buildings.txt`

## Description

Unity Building The transference via uplink node of machine consciousness is a useful tool to ensure units remain unified in their task. This building is equivalent to a level 1 Unity Building.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Hive Cluster](https://www.stnewhorizons.org/ai/tech/tech_society_12705.md) (`tech_society_12705`)

## Upgrades To

- [Network Junction](https://www.stnewhorizons.org/ai/buildings/building_alpha_hub_2.md) (`building_alpha_hub_2`)

## Upgrade chain (4 levels)

1. [Uplink Node](https://www.stnewhorizons.org/ai/buildings/building_alpha_hub_1.md) (`building_alpha_hub_1`) (this building)
2. [Network Junction](https://www.stnewhorizons.org/ai/buildings/building_alpha_hub_2.md) (`building_alpha_hub_2`)
3. [System Conflux](https://www.stnewhorizons.org/ai/buildings/building_alpha_hub_3.md) (`building_alpha_hub_3`)
4. [Alpha Hub](https://www.stnewhorizons.org/ai/buildings/building_alpha_hub_4.md) (`building_alpha_hub_4`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +200 Minerals
- **Upkeep:**
  - +1 Energy Credits
- **Produces:**
  - **Trigger:**
    - The owner exists
  - +2 Unity
  - Multiplier: Owner.Trigger:Num Ascension Perks

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Evaluator](https://www.stnewhorizons.org/ai/jobs/evaluator.md) (`evaluator`): +200 (planet modifier)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +2
- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -1
- **Modifies resources (1):**
  - +5% Output of [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) (`planet_jobs_unity_produces_mult`, planet modifier)

## Modifiers

- **Planet Modifier:**
  - +5% Unity from Jobs
  - +200 Evaluator Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Country flag *"machine_race"* is set

## Allow

Conditions that must be met to build it (`allow`):

- This building requires having at least a level 2 capital facility to support it.: **yes**

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
