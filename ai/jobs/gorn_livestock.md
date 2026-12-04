# Live Prey

- **Type:** Job
- **ID:** `gorn_livestock`
- **Listed in:** [Jobs > worker](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=gorn_livestock](https://www.stnewhorizons.org/economy.html?tab=jobs&select=gorn_livestock)

## Info

- **Category:** `worker`
- **Capped by Modifier:** No
- **Icon:** `job_gorn_livestock`
- **File:** `STH_event_jobs.txt`

## Description

Slaves of the Gorn, used as live prey for their young or breeding sacs to host their hatchlings. A terrible fate for anyone.

## Resources

What this job produces and consumes:

- Category: Livestock
- **Upkeep:**
  - -0.1 Food
- **Produces:**
  - +0.5 Alloys
  - +1 Energy Credits
  - +1 Supplies

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Alloys](https://www.stnewhorizons.org/ai/resources/alloys.md) (`alloys`) +0.5, [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) +1, [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) +1
- **Upkeep:** [Food](https://www.stnewhorizons.org/ai/resources/food.md) (`food`) --0.1

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Country flag *"gorn_empire"* is set
    - The planet -> Growing Species exists
    - **The planet -> Growing Species:**
      - Has trait **Reptilian**
  - **Modifier:**
    - +33% Pop Growth

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Is enslaved

## Possible

Further conditions for a pop to work this job (`possible`):

- Is organic
- The owner exists
- **The owner:**
  - Country flag *"gorn_empire"* is set
- Is Robotic Species: **no**
- **None of these:**
  - Has trait **Reptilian**
  - Has trait **Assimilated**
  - Has trait **Holographic Lifeform**
- **Any one of:**
  - **Has Citizenship Type:**
    - Type: Slaves
  - **Has Slavery Type:**
    - Type: Indentured Servitude
  - **Has Slavery Type:**
    - Type: Livestock

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 10
- **Blocked** if Is Robotic Species:
- **More likely (x100)** if Is enslaved

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_gorn_livestock_add`):

### Buildings (1)

- [Gorn Harvesting Compounds](https://www.stnewhorizons.org/ai/buildings/building_harvesting_gorn_1.md) (`building_harvesting_gorn_1`): +500 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
