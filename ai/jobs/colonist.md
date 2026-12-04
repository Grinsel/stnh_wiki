# Colonist

- **Type:** Job
- **ID:** `colonist`
- **Listed in:** [Jobs > worker](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=colonist](https://www.stnewhorizons.org/economy.html?tab=jobs&select=colonist)

## Info

- **Category:** `worker`
- **Capped by Modifier:** No
- **Icon:** `job_colonist`
- **File:** `STH_jobs.txt`

## Description

The creation of a new colony is hard work, with workers required to undertake many roles simultaneously.

## Resources

What this job produces and consumes:

- **Produces:**
  - **Trigger:**
    - The owner exists
    - **The owner:**
      - Is not a Lithoid empire
      - Is not a Machine Empire
      - Is Borg Empire: **no**
  - +2 Food

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Food](https://www.stnewhorizons.org/ai/resources/food.md) (`food`) +2

## Modifiers

- **Planet Modifier:**
  - +10% Building Build Speed
- **Triggered Planet Modifier:**
  - **Potential:**
    - *Always*
  - +500 Amenities
  - Mult: Value:Scripted Modifier Mult
  - `MODIFIER = true`
  - `pop_job_amenities_mult = true`

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- Is Shackled Holo: **no**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 200
- **Less likely (x0.1)** if Can Take Servant Job:
- **More likely (x2)** if
  - Has trait **Domestic Protocols** OR Has trait **Charismatic**
- **Less likely (x0.8)** if Has trait **Repugnant**

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_colonist_add`):

### Buildings (1)

- [Field Headquarters](https://www.stnewhorizons.org/ai/buildings/building_colony_shelter.md) (`building_colony_shelter`): +300 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
