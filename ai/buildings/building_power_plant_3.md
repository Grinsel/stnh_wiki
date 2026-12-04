# Planetary Power Grid

- **Type:** Building
- **ID:** `building_power_plant_3`
- **Listed in:** [Buildings > Resource](groups/resource.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_power_plant_3](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_power_plant_3)

## Properties

- **Category:** Resource (`resource`)
- **Build Time:** 400 days
- **Capital building:** No
- **Can be built:** No
- **Can be demolished:** Yes
- **Building sets:** `generator`
- **Icon:** `building_power_plant_3`
- **File:** `STH_buildings.txt`

## Description

Power Plant The planetary energy grid now spans the entire world, with transmitters and cabling extending across continents. Power plants are linked in unison allowing shortages in one area to be shored by another. This building is equivalent to a level 3 Power Plant.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Artificial Krieger Waves](../tech/tech_physics_artificial_116.md) (`tech_physics_artificial_116`)

## Upgrades To

- [Central Energy Complex](building_power_plant_4.md) (`building_power_plant_4`)

## Upgraded from

- [Power Hub](building_power_plant_2.md) (`building_power_plant_2`)

## Upgrade chain (4 levels)

1. [Fusion Reactors](building_power_plant_1.md) (`building_power_plant_1`)
2. [Power Hub](building_power_plant_2.md) (`building_power_plant_2`)
3. [Planetary Power Grid](building_power_plant_3.md) (`building_power_plant_3`) (this building)
4. [Central Energy Complex](building_power_plant_4.md) (`building_power_plant_4`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +400 Minerals
- **Upkeep:**
  - **Trigger:**
    - The owner exists
    - **The owner:**
      - Is player-controlled
  - +2 Deuterium

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Deuterium](../resources/sr_deuterium.md) (`sr_deuterium`) -2

## Modifiers

- **Planet Modifier:**
  - +30% Pop Technician Bonus Workforce Mult
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Has researched **Commercial Lateral Vector Transporter**
  - **Modifier:**
    - +2% Immigration Pull

## Allow

Conditions that must be met to build it (`allow`):

- This building requires having a level 3 capital facility to support it.: **yes**

---

[Buildings index](index.md) | [All areas](../index.md)
