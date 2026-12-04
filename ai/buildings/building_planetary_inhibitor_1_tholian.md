# Planetary Warp Inhibitor

- **Type:** Building
- **ID:** `building_planetary_inhibitor_1_tholian`
- **Listed in:** [Buildings > Army](https://www.stnewhorizons.org/ai/buildings/groups/army.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_planetary_inhibitor_1_tholian](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_planetary_inhibitor_1_tholian)

## Properties

- **Category:** Army (`army`)
- **Build Time:** 240 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Building sets:** `fortress`
- **Icon:** `building_planetary_shield_1`
- **File:** `STH_buildings.txt`

## Description

Military Facility The power requirements to neutralise warp fields within local space are massive, and require the energy resources of a region to operate effectively. The disruptions in warp bubbles by the projected web allow for enemy fleets to be pulled from warp within range of the planet, giving time for local defence forces to engage their opponents before they can escape. This building is equivalent to a level 1 Military Facility.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Energy Filament Spinner](https://www.stnewhorizons.org/ai/tech/tech_physics_field_manipulation_240.md) (`tech_physics_field_manipulation_240`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +150 Minerals

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Technician Drone](https://www.stnewhorizons.org/ai/jobs/technician_drone.md) (`technician_drone`): +100 (triggered planet modifier, only while its condition is met)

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
  - Country flag *"tholian_assembly"* is set
- **Not:** Has active modifier **Demilitarised Planet**

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
