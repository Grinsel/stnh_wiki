# Warrior

- **Type:** Job
- **ID:** `primitive_warrior`
- **Listed in:** [Jobs > specialist](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=primitive_warrior](https://www.stnewhorizons.org/economy.html?tab=jobs&select=primitive_warrior)

## Info

- **Category:** `specialist`
- **Capped by Modifier:** Yes
- **Icon:** `job_primitive_warrior`
- **File:** `05_primitive_jobs.txt`

## Description

Members of a combative warrior class. These fighters rely on bladed weapons, spears or various blunt instruments to see them through combat.

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- **The owner:**
  - Is a primitive civilization
  - Country flag *"bronze_age"* is set OR Country flag *"iron_age"* is set OR Country flag *"late_medieval_age"* is set OR Country flag *"renaissance_age"* is set OR Country flag *"steam_age"* is set

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 100
- **More likely (x6)** if Is Militarist
- **Blocked** if Is Pacifist

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_primitive_warrior_add`):

### Buildings (1)

- [Stone Palaces](https://www.stnewhorizons.org/ai/buildings/building_stone_palace.md) (`building_stone_palace`): +100 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
