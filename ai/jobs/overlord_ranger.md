# Overlord Ranger

- **Type:** Job
- **ID:** `overlord_ranger`
- **Listed in:** [Jobs > worker](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=overlord_ranger](https://www.stnewhorizons.org/economy.html?tab=jobs&select=overlord_ranger)

## Info

- **Category:** `worker`
- **Capped by Modifier:** Yes
- **Icon:** `job_ranger`
- **File:** `08_overlord_jobs.txt`

## Description

Tasked with ensuring that nature is always present in some form on the planet, the Ranger is on the lookout for anything that could endanger the area sectioned off by the Overlord.

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Modifies resources (1):**
  - -10% Upkeep of [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) (`planet_pops_consumer_goods_upkeep_mult`, planet modifier)

## Modifiers

- **Planet Modifier:**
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

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_overlord_ranger_add`):

### Buildings (1)

- [Ranger Lodge](https://www.stnewhorizons.org/ai/buildings/holding_park_ranger_lodge.md) (`holding_park_ranger_lodge`): +100 (triggered planet modifier, only while its condition is met)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
