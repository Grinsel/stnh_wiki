# Commodore

- **Type:** Job
- **ID:** `commodore`
- **Listed in:** [Jobs > specialist](index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=commodore](https://www.stnewhorizons.org/economy.html?tab=jobs&select=commodore)

## Info

- **Category:** `specialist`
- **Capped by Modifier:** No
- **Icon:** `job_soldier`
- **File:** `STH_specialist_jobs.txt`

## Description

Commodores are often employed to command smaller detachments of vessels.

## Resources

What this job produces and consumes:

- Category: Soldier Jobs
- **Upkeep:**
  - **Trigger:**
    - Job Is Hirogen: **yes**
  - +1 Supplies
- **Produces:**
  - +4 Trained Officers
  - +2 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Trained Officers](../resources/sr_crew.md) (`sr_crew`) +4, [Unity](../resources/unity.md) (`unity`) +2
- **Upkeep:** [Supplies](../resources/consumer_goods.md) (`consumer_goods`) -1

## Modifiers

- **Country Modifier:**
  - +0.55 Naval Capacity
- **Triggered Country Modifier:**
  - **Potential:**
    - **The planet:**
      - The owner exists
      - **The owner:**
        - Can Hire Mercenaries: **yes**
  - **Modifier:**
    - +0.55 Naval Capacity

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- Soldier Job Check Trigger: **yes**
- **If the following is true:**
  - **The owner:**
    - Is Dominion Job Empire: **yes**
- **Then do:**
  - **The species:**
    - Species flag *"species_ketracel_upkeep"* is set

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 50
- **Less likely (x0.2)** if Has Citizenship Rights:
- **Less likely (x0.1)** if Can Take Servant Job:
- **More likely (x2)** if Is Strong Species:
- **Less likely (x0.1)** if Is Weak Species:
- **Less likely (x0.4)** if
  - Is enslaved
  - **Has Slavery Type:**
    - Type: Indentured Servitude

## Provided by (19)

Buildings, districts and deposits whose modifiers add this job (`job_commodore_add`):

### Buildings (19)

- [Jem'Hadar Mustering Square](../buildings/building_jemhadar_mustering_1.md) (`building_jemhadar_mustering_1`): +100 (planet modifier)
- [Jem'Hadar Elimination Grounds](../buildings/building_jemhadar_mustering_2.md) (`building_jemhadar_mustering_2`): +200 (planet modifier)
- [Jem'Hadar Simulation Matrix](../buildings/building_jemhadar_mustering_3.md) (`building_jemhadar_mustering_3`): +300 (planet modifier)
- [Jem'Hadar Armaments Depot](../buildings/building_jemhadar_mustering_4.md) (`building_jemhadar_mustering_4`): +400 (planet modifier)
- [Recruit Academy](../buildings/building_military_academy_1.md) (`building_military_academy_1`): +150 (triggered planet modifier, only while its condition is met)
- [Laikan Military Centre](../buildings/building_military_academy_andoria_1.md) (`building_military_academy_andoria_1`): +100 (planet modifier)
- [Laikan Military Academy](../buildings/building_military_academy_andoria_2.md) (`building_military_academy_andoria_2`): +200 (planet modifier)
- [Laikan Military Complex](../buildings/building_military_academy_andoria_3.md) (`building_military_academy_andoria_3`): +300 (planet modifier)
- [Laikan Military Nexus](../buildings/building_military_academy_andoria_4.md) (`building_military_academy_andoria_4`): +400 (planet modifier)
- [Hunter Training Centre](../buildings/building_military_academy_hirogen_1.md) (`building_military_academy_hirogen_1`): +100 (planet modifier)
- [Hunter Training Academy](../buildings/building_military_academy_hirogen_2.md) (`building_military_academy_hirogen_2`): +200 (planet modifier)
- [Hunter Training Complex](../buildings/building_military_academy_hirogen_3.md) (`building_military_academy_hirogen_3`): +300 (planet modifier)
- [Holographic Training Centre](../buildings/building_military_academy_hirogen_4.md) (`building_military_academy_hirogen_4`): +400 (planet modifier)
- [Zakdornian Military College](../buildings/building_military_academy_stragegos_1.md) (`building_military_academy_stragegos_1`): +100 (planet modifier)
- [Zakdornian Strategium](../buildings/building_military_academy_stragegos_2.md) (`building_military_academy_stragegos_2`): +200 (planet modifier)
- [Zakdornian High Strategos](../buildings/building_military_academy_stragegos_3.md) (`building_military_academy_stragegos_3`): +300 (planet modifier)
- [Zakdornian Grand Strategos](../buildings/building_military_academy_stragegos_4.md) (`building_military_academy_stragegos_4`): +400 (planet modifier)
- [Naval Supply Depot](../buildings/building_naval_depot_1.md) (`building_naval_depot_1`): +50 (triggered planet modifier, only while its condition is met)
- [Off-World Tsunkatse Arena](../buildings/building_offworld_tsunkate.md) (`building_offworld_tsunkate`): +200 (planet modifier)

---

[Jobs index](index.md) | [All areas](../index.md)
