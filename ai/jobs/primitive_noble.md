# Feudal Noble

- **Type:** Job
- **ID:** `primitive_noble`
- **Listed in:** [Jobs > ruler](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=primitive_noble](https://www.stnewhorizons.org/economy.html?tab=jobs&select=primitive_noble)

## Info

- **Category:** `ruler`
- **Capped by Modifier:** Yes
- **Icon:** `job_primitive_noble`
- **File:** `05_primitive_jobs.txt`

## Description

The landed nobility rule from their stone castles and keeps.

## Resources

What this job produces and consumes:

- Category: Politician Jobs
- **Produces:**
  - +1 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +1

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - *Always*
  - +300 Amenities
  - Mult: Value:Scripted Modifier Mult
  - `MODIFIER = true`
  - `pop_job_amenities_mult = true`

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is free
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

- Base priority: 1000
- Mult: Value:Scripted Modifier Job Weight Mult
- `MODIFIER = true`
- `pop_job_amenities_mult = true`

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_primitive_noble_add`):

### Buildings (1)

- [Stone Palaces](https://www.stnewhorizons.org/ai/buildings/building_stone_palace.md) (`building_stone_palace`): +100 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
