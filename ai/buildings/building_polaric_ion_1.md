# Polaric Ion Power Station

- **Type:** Building
- **ID:** `building_polaric_ion_1`
- **Listed in:** [Buildings > Resource](https://www.stnewhorizons.org/ai/buildings/groups/resource.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_polaric_ion_1](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_polaric_ion_1)

## Properties

- **Category:** Resource (`resource`)
- **Build Time:** 240 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Building sets:** `generator`, `industrial`
- **Icon:** `building_polaric_ion_0`
- **File:** `STH_buildings.txt`

## Description

Power Plant A highly-volatile form of energy based on polaric ion particles. Although polaric ions are capable of generating power on a large scale, polaric ion devices were prone to subspace chain reactions. Due to the dangers associated with this energy source, many do not like to live on planets with these stations. This building is equivalent to a level 1 Power Plant.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Polaric Ion Power Station](https://www.stnewhorizons.org/ai/tech/tech_physics_field_manipulation_117.md) (`tech_physics_field_manipulation_117`)

## Upgrades To

- [Omega Facility](https://www.stnewhorizons.org/ai/buildings/building_omega_facility_2.md) (`building_omega_facility_2`)

## Upgrade chain (2 levels)

1. [Polaric Ion Power Station](https://www.stnewhorizons.org/ai/buildings/building_polaric_ion_1.md) (`building_polaric_ion_1`) (this building)
2. [Omega Facility](https://www.stnewhorizons.org/ai/buildings/building_omega_facility_2.md) (`building_omega_facility_2`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +200 Minerals
- **Produces:**
  - +25 Energy Credits

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Technician Drone](https://www.stnewhorizons.org/ai/jobs/technician_drone.md) (`technician_drone`): +100 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) +25
- **Modifies resources (1):**
  - -10% Output of [Food](https://www.stnewhorizons.org/ai/resources/food.md) (`food`) (`planet_farmers_food_produces_mult`, planet modifier)

## Modifiers

- **Planet Modifier:**
  - -10% Food from Farmers
  - -0.1 Biological Pop Happiness
  - -0.1 Habitability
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

## Allow

Conditions that must be met to build it (`allow`):

- This building requires having at least a level 2 capital facility to support it.: **yes**

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
