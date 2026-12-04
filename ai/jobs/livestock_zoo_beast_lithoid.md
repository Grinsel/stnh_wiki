# Gladiatorial Xeno

- **Type:** Job
- **ID:** `livestock_zoo_beast_lithoid`
- **Listed in:** [Jobs > pre_sapients](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=livestock_zoo_beast_lithoid](https://www.stnewhorizons.org/economy.html?tab=jobs&select=livestock_zoo_beast_lithoid)

## Info

- **Category:** `pre_sapients`
- **Capped by Modifier:** Yes
- **Icon:** `job_livestock_zoo_beast_lithoid`
- **File:** `00_other_jobs.txt`

## Description

These xenos are pitted in combat against our warriors, entertaining the masses while keeping the bestial population at sustainable levels.

## Resources

What this job produces and consumes:

- Category: Livestock
- **Upkeep:**
  - +1 Minerals

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Minerals](https://www.stnewhorizons.org/ai/resources/minerals.md) (`minerals`) -1

## Modifiers

- **Triggered Planet Modifier:**
  - +100 Amenities
  - Mult: Value:Scripted Modifier Mult
  - `MODIFIER = true`
  - `pop_job_amenities_mult = true`

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Is enslaved
- Is sapient
- Is Robotic: **no**

## Possible

Further conditions for a pop to work this job (`possible`):

- **Any one of:**
  - **Has Citizenship Type:**
    - Type: Slaves
    - Empire: Owner
  - **Has Citizenship Type:**
    - Type: Exploited Drones
    - Empire: Owner
- **Has Slavery Type:**
  - Type: Livestock
- **The planet:**
  - The owner exists
  - **The owner:**
    - Has valid civic: **Warrior Culture**
  - Has Active Building: Xeno Zoo
- Is Lithoid: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 0.01
- Mult: Value:Scripted Modifier Job Weight Mult
- `MODIFIER = true`
- `pop_job_amenities_mult = true`
- **More likely (x1.05)** if
  - The planet exists
  - **The planet:**
    - Free Amenities: fewer than 500
    - **Num Assigned Jobs:**
      - Job: Livestock Zoo Beast
      - `value = 0`

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
