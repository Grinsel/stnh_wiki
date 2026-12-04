# Overlord Ranger Drone

- **Type:** Job
- **ID:** `overlord_ranger_drone`
- **Listed in:** [Jobs > simple_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=overlord_ranger_drone](https://www.stnewhorizons.org/economy.html?tab=jobs&select=overlord_ranger_drone)

## Info

- **Category:** `simple_drone`
- **Capped by Modifier:** Yes
- **Icon:** `job_ranger`
- **File:** `08_overlord_jobs.txt`

## Description

Tasked with ensuring that nature is always present in some form on the planet, the Ranger is on the lookout for anything that could endanger the area sectioned off by the Overlord.

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Modifies resources (1):**
  - -10% Upkeep of [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) (`planet_pops_consumer_goods_upkeep_mult`, triggered planet modifier)

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Country Uses Consumer Goods: **yes**
  - -10% Pop Consumer Goods Upkeep

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is free
- Is not being purged
- Is not being assimilated
- Is sapient

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 200

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
