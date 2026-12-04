# Aldea Planetary Cloak

- **Type:** Building
- **ID:** `building_planetary_shield_4`
- **Listed in:** [Buildings > Army](https://www.stnewhorizons.org/ai/buildings/groups/army.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_planetary_shield_4](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_planetary_shield_4)

## Properties

- **Category:** Army (`army`)
- **Build Time:** 480 days
- **Capital building:** No
- **Can be built:** No
- **Can be demolished:** Yes
- **Building sets:** `fortress`
- **Icon:** `building_planetary_shield_5`
- **File:** `STH_buildings.txt`

## Description

Military Facility We have now managed to combine our planetary shield with a cloaking device to offer, not only protection, but also camouflage. The protection of the planetary field makes targeting the surface almost impossible. This building is equivalent to a level 4 Military Facility.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Aldean Planetary Cloaking Device](https://www.stnewhorizons.org/ai/tech/tech_physics_aldean_100.md) (`tech_physics_aldean_100`)

## Upgraded from

- [Planetary Shield Generator](https://www.stnewhorizons.org/ai/buildings/building_planetary_shield_3.md) (`building_planetary_shield_3`)

## Upgrade chain (4 levels)

1. [Bunker Network](https://www.stnewhorizons.org/ai/buildings/building_planetary_shield_1.md) (`building_planetary_shield_1`)
2. [Active Planetary Defense System](https://www.stnewhorizons.org/ai/buildings/building_planetary_shield_2.md) (`building_planetary_shield_2`)
3. [Planetary Shield Generator](https://www.stnewhorizons.org/ai/buildings/building_planetary_shield_3.md) (`building_planetary_shield_3`)
4. [Aldea Planetary Cloak](https://www.stnewhorizons.org/ai/buildings/building_planetary_shield_4.md) (`building_planetary_shield_4`) (this building)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +500 Minerals
- **Upkeep:**
  - +15 Energy Credits
  - **Trigger:**
    - The owner exists
    - **The owner:**
      - Is player-controlled
  - +4 Deuterium

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Technician Drone](https://www.stnewhorizons.org/ai/jobs/technician_drone.md) (`technician_drone`): +100 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -15, [Deuterium](https://www.stnewhorizons.org/ai/resources/sr_deuterium.md) (`sr_deuterium`) -4

## Modifiers

- **Planet Modifier:**
  - -75% Orbital Bombardment Damage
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
  - Is Assimilator Tech: **no**
- **None of these:**
  - Is Voth Ark Or City Ship: **yes**
  - Has active modifier **Demilitarised Planet**

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
