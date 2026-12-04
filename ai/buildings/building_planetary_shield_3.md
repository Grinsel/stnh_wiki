# Planetary Shield Generator

- **Type:** Building
- **ID:** `building_planetary_shield_3`
- **Listed in:** [Buildings > Army](https://www.stnewhorizons.org/ai/buildings/groups/army.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_planetary_shield_3](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_planetary_shield_3)

## Properties

- **Category:** Army (`army`)
- **Build Time:** 360 days
- **Capital building:** No
- **Can be built:** No
- **Can be demolished:** Yes
- **Building sets:** `fortress`
- **Icon:** `building_planetary_shield_4`
- **File:** `STH_buildings.txt`

## Description

Military Facility Planetary Shields, a technology that was previously impractical due to energy concerns, are now a feasible reality thanks to advances in power production and predictive virtual intelligence (VI). Numerous surface generators act as 'focus points' for the protective web that envelops the planet, while a sophisticated VI allocates power to the generators that require it most quickly, based on incoming fire. In theory, this system can only be overcome by an orbital bombardment involving a fleet of enormous proportions. This building is equivalent to a level 3 Military Facility.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Planetary Shielding](https://www.stnewhorizons.org/ai/tech/tech_engineering_planetary_601.md) (`tech_engineering_planetary_601`)

## Upgrades To

- [Aldea Planetary Cloak](https://www.stnewhorizons.org/ai/buildings/building_planetary_shield_4.md) (`building_planetary_shield_4`)

## Upgraded from

- [Active Planetary Defense System](https://www.stnewhorizons.org/ai/buildings/building_planetary_shield_2.md) (`building_planetary_shield_2`)

## Upgrade chain (4 levels)

1. [Bunker Network](https://www.stnewhorizons.org/ai/buildings/building_planetary_shield_1.md) (`building_planetary_shield_1`)
2. [Active Planetary Defense System](https://www.stnewhorizons.org/ai/buildings/building_planetary_shield_2.md) (`building_planetary_shield_2`)
3. [Planetary Shield Generator](https://www.stnewhorizons.org/ai/buildings/building_planetary_shield_3.md) (`building_planetary_shield_3`) (this building)
4. [Aldea Planetary Cloak](https://www.stnewhorizons.org/ai/buildings/building_planetary_shield_4.md) (`building_planetary_shield_4`)

## Resources

Cost to build, upkeep and production:

- Category: Fortresses
- **Cost:**
  - +400 Minerals
- **Upkeep:**
  - +10 Energy Credits
  - **Trigger:**
    - The owner exists
    - **The owner:**
      - Is player-controlled
  - +3 Deuterium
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
- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -10, [Deuterium](https://www.stnewhorizons.org/ai/resources/sr_deuterium.md) (`sr_deuterium`) -3

## Modifiers

- **Planet Modifier:**
  - -50% Orbital Bombardment Damage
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
