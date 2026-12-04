# Shipyard Worker

- **Type:** Job
- **ID:** `shipyard_worker`
- **Listed in:** [Jobs > specialist](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=shipyard_worker](https://www.stnewhorizons.org/economy.html?tab=jobs&select=shipyard_worker)

## Info

- **Category:** `specialist`
- **Capped by Modifier:** No
- **Icon:** `job_entertainer`
- **File:** `STH_jobs.txt`

## Description

Highly skilled workers capable of operating the technology and machinery required to create starships.

## Resources

What this job produces and consumes:

- Category: Entertainer Jobs
- **Upkeep:**
  - +1 Supplies
- **Produces:**
  - +2 Energy Credits
  - +2 Engineering Research
  - +2 Alloys

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Alloys](https://www.stnewhorizons.org/ai/resources/alloys.md) (`alloys`) +2, [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) +2, [Engineering Research](https://www.stnewhorizons.org/ai/resources/engineering_research.md) (`engineering_research`) +2
- **Upkeep:** [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) -1

## Modifiers

- **Country Modifier:**
  - +5% Shipyard Build Speed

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

- Base priority: 25
- **Less likely (x0.8)** if
  - Is enslaved
  - **Has Slavery Type:**
    - Type: Indentured Servitude

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_shipyard_worker_add`):

### Districts (1)

- [Naval Shipyard](https://www.stnewhorizons.org/ai/districts/district_generator_spec_fortress_naval.md) (`district_generator_spec_fortress_naval`): +100 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
