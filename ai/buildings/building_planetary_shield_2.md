# Active Planetary Defense System

- **Type:** Building
- **ID:** `building_planetary_shield_2`
- **Listed in:** [Buildings > Army](https://www.stnewhorizons.org/ai/buildings/groups/army.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_planetary_shield_2](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_planetary_shield_2)

## Properties

- **Category:** Army (`army`)
- **Build Time:** 240 days
- **Capital building:** No
- **Can be built:** No
- **Can be demolished:** Yes
- **Building sets:** `fortress`
- **Icon:** `building_planetary_shield_3`
- **File:** `STH_buildings.txt`

## Description

Military Facility Using a combination of low-orbit military satellites, surface to air missile defenses, superior construction methods and reactive armor plating to existing military installations, this integrated system hardens all planetary infrastructure against space-borne bombardments and attacks. This building is equivalent to a level 2 Military Facility.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Planetary Defenses Consolidation](https://www.stnewhorizons.org/ai/tech/tech_society_12382.md) (`tech_society_12382`)

## Upgrades To

- [Planetary Shield Generator](https://www.stnewhorizons.org/ai/buildings/building_planetary_shield_3.md) (`building_planetary_shield_3`)

## Upgraded from

- [Bunker Network](https://www.stnewhorizons.org/ai/buildings/building_planetary_shield_1.md) (`building_planetary_shield_1`)

## Upgrade chain (4 levels)

1. [Bunker Network](https://www.stnewhorizons.org/ai/buildings/building_planetary_shield_1.md) (`building_planetary_shield_1`)
2. [Active Planetary Defense System](https://www.stnewhorizons.org/ai/buildings/building_planetary_shield_2.md) (`building_planetary_shield_2`) (this building)
3. [Planetary Shield Generator](https://www.stnewhorizons.org/ai/buildings/building_planetary_shield_3.md) (`building_planetary_shield_3`)
4. [Aldea Planetary Cloak](https://www.stnewhorizons.org/ai/buildings/building_planetary_shield_4.md) (`building_planetary_shield_4`)

## Resources

Cost to build, upkeep and production:

- Category: Fortresses
- **Cost:**
  - +300 Minerals
- **Upkeep:**
  - +5 Energy Credits
  - **Trigger:**
    - The owner exists
    - **The owner:**
      - Is player-controlled
  - +2 Deuterium
- **Produces:**
  - **Trigger:**
    - The owner exists
    - **The owner:**
      - Has Active Tradition: Resistance is Frugal
  - +3 Unity

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Technician Drone](https://www.stnewhorizons.org/ai/jobs/technician_drone.md) (`technician_drone`): +100 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +3
- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -5, [Deuterium](https://www.stnewhorizons.org/ai/resources/sr_deuterium.md) (`sr_deuterium`) -2

## Modifiers

- **Planet Modifier:**
  - -40% Orbital Bombardment Damage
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
