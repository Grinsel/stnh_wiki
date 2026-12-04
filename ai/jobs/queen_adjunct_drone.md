# Queen Adjunct

- **Type:** Job
- **ID:** `queen_adjunct_drone`
- **Listed in:** [Jobs > complex_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=queen_adjunct_drone](https://www.stnewhorizons.org/economy.html?tab=jobs&select=queen_adjunct_drone)

## Info

- **Category:** `complex_drone`
- **Capped by Modifier:** No
- **Icon:** `job_culture_worker`
- **File:** `STH_jobs.txt`

## Description

Queen adjunct drones are found only on the primary Unicomplex hub. They filter and coordinate the vast amount of information flowing through the hive mind, making it easier for the Collective to administer its empire. Reduces effective empire size by -1% for every assimilated species, to a maximum of -75% Increases available envoys by +1 for every 10 assimilated species, to a maximum of +6

## Resources

What this job produces and consumes:

- Category: Culture Worker Jobs
- **Upkeep:**
  - +2 Supplies

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) -2

## Modifiers

- **Planet Modifier:**
  - +5 Amenities
- **Triggered Country Modifier:**
  - **Potential:**
    - **The planet:**
      - The owner exists
  - **Modifier:**
    - -1% Empire Size
  - Mult: Owner.Value:Borg Empire Size Species Mult

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is free
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- Is Shackled Holo: **no**
- The owner exists
- **The owner:**
  - Is Assimilator Tech: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 100
- **More likely (x2)** if
  - **The owner:**
    - Is AI-controlled

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_queen_adjunct_drone_add`):

### Buildings (1)

- [Central Unimatrix Uplink](https://www.stnewhorizons.org/ai/buildings/building_naval_HQ_1_borg.md) (`building_naval_HQ_1_borg`): +100 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
