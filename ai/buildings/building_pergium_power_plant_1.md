# Pergium Power Station

- **Type:** Building
- **ID:** `building_pergium_power_plant_1`
- **Listed in:** [Buildings > Resource](https://www.stnewhorizons.org/ai/buildings/groups/resource.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_pergium_power_plant_1](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_pergium_power_plant_1)

## Properties

- **Category:** Resource (`resource`)
- **Build Time:** 240 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Building sets:** `generator`, `industrial`
- **Set flags:** `just_queued_pergium`
- **Icon:** `building_pergium_power_plant_0`
- **File:** `STH_buildings.txt`

## Description

Power Plant With the discovery of advanced Pergium refining techniques, we are now able to create power plants that utilise this powerful yet relatively safe radioactive element. Sitting atop existing deposits of Pergium, these resource-hungry stations are capable of generating more power than the more timid and conventional fusion reactors. This building is equivalent to a level 1 Power Plant.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Pergium Refining](https://www.stnewhorizons.org/ai/tech/tech_engineering_pergium_592.md) (`tech_engineering_pergium_592`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +200 Minerals
  - +50 Pergium
- **Upkeep:**
  - +1 Pergium
- **Produces:**
  - **Trigger:**
    - The owner exists
    - **The owner:**
      - **Not:** Has Deficit: Pergium
  - +25 Energy Credits

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Technician Drone](https://www.stnewhorizons.org/ai/jobs/technician_drone.md) (`technician_drone`): +100 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) +25
- **Upkeep:** [Pergium](https://www.stnewhorizons.org/ai/resources/sr_pergium.md) (`sr_pergium`) -1

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Has a drone authority
  - **Modifier:**
    - +100 Technician Drone Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Is Borg Empire: **no**
- Is Artificial Planet: **no**
- Non Standard Non Industrial Capitals: **no**

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
