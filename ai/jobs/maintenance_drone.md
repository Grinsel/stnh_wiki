# Maintenance Drone

- **Type:** Job
- **ID:** `maintenance_drone`
- **Listed in:** [Jobs > maintenance_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=maintenance_drone](https://www.stnewhorizons.org/economy.html?tab=jobs&select=maintenance_drone)

## Info

- **Category:** `maintenance_drone`
- **Capped by Modifier:** No
- **Icon:** `job_maintenance_drone`
- **File:** `04_gestalt_jobs.txt`

## Description

The machinery, systems and infrastructure that serve our needs must be constantly maintained. As must other drones.

## Resources

What this job produces and consumes:

- Category: Maintenance Drones
- **Produces:**
  - +1 Trade

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Trade](https://www.stnewhorizons.org/ai/resources/trade.md) (`trade`) +1

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - *Always*
  - +400 Amenities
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

- **Hidden Trigger:**
  - The owner exists
- **The owner:**
  - Is Gestalt Country: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 3
- Mult: Value:Scripted Modifier Job Weight Mult
- `MODIFIER = true`
- `pop_job_amenities_mult = true`
- **More likely (x1.1)** if
  - The owner exists
  - Years passed: fewer than 1
  - **The owner:**
    - Has valid civic: **Driven Assimilator**
  - Has trait **Cybernetic**

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
