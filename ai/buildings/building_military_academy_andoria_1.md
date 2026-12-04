# Laikan Military Centre

- **Type:** Building
- **ID:** `building_military_academy_andoria_1`
- **Listed in:** [Buildings > Army](groups/army.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_military_academy_andoria_1](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_military_academy_andoria_1)

## Properties

- **Category:** Army (`army`)
- **Build Time:** 120 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Building sets:** `research`, `fortress`
- **Icon:** `building_military_academy`
- **File:** `STH_buildings.txt`

## Description

Military Facility This facility serves as a primary local hub for Laikan military operations, handling recruitment, basic training, and essential logistical support for regional defense forces. This building is equivalent to a level 1 Military Facility.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Planetary Defenses](../tech/tech_defense_army.md) (`tech_defense_army`)

## Upgrades To

- [Laikan Military Academy](building_military_academy_andoria_2.md) (`building_military_academy_andoria_2`)

## Upgrade chain (4 levels)

1. [Laikan Military Centre](building_military_academy_andoria_1.md) (`building_military_academy_andoria_1`) (this building)
2. [Laikan Military Academy](building_military_academy_andoria_2.md) (`building_military_academy_andoria_2`)
3. [Laikan Military Complex](building_military_academy_andoria_3.md) (`building_military_academy_andoria_3`)
4. [Laikan Military Nexus](building_military_academy_andoria_4.md) (`building_military_academy_andoria_4`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +300 Minerals
- **Upkeep:**
  - +1 Energy Credits

## Jobs provided (2)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Commodore](../jobs/commodore.md) (`commodore`): +100 (planet modifier)
- [ECH](../jobs/holo_commodore.md) (`holo_commodore`): +2 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](../resources/energy.md) (`energy`) -1

## Modifiers

- **Planet Modifier:**
  - +100 Commodore Jobs
  - +1 Defense Armies
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Has adopted tradition **Please state the nature...**
  - **Modifier:**
    - +2 Holo Commodore Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Country flag *"andorian_empire"* is set OR Country flag *"united_federation_of_planets"* is set
- **The planet:**
  - Has Carrier Flag: Planet Andoria
- **Not:** Has active modifier **Demilitarised Planet**

---

[Buildings index](index.md) | [All areas](../index.md)
