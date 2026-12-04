# Slave Auctioneer

- **Type:** Job
- **ID:** `slave_orion`
- **Listed in:** [Jobs > worker](index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=slave_orion](https://www.stnewhorizons.org/economy.html?tab=jobs&select=slave_orion)

## Info

- **Category:** `worker`
- **Capped by Modifier:** No
- **Icon:** `job_enforcer`
- **File:** `STH_jobs.txt`

## Description

The slave auctions require management in order to maximise profit. These auctioneers pride themselves on selling the right slave to the right customer at the right time.

## Resources

What this job produces and consumes:

- Category: Enforcer Jobs
- **Upkeep:**
  - +2 Trained Officers

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Trained Officers](../resources/sr_crew.md) (`sr_crew`) -2
- **Modifies resources (1):**
  - +3% Output of [Trade](../resources/trade.md) (`trade`) (`planet_buildings_trade_produces_mult`, planet modifier)

## Modifiers

- **Planet Modifier:**
  - +3% Buildings Trade Production

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Is enslaved
- Has Planet: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 25

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_slave_orion_add`):

### Buildings (1)

- [Slave Market](../buildings/building_slave_camp_1.md) (`building_slave_camp_1`): +100 (planet modifier)

---

[Jobs index](index.md) | [All areas](../index.md)
