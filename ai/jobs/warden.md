# Warden

- **Type:** Job
- **ID:** `warden`
- **Listed in:** [Jobs > ruler](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=warden](https://www.stnewhorizons.org/economy.html?tab=jobs&select=warden)

## Info

- **Category:** `ruler`
- **Capped by Modifier:** No
- **Icon:** `job_administrator`
- **File:** `STH_ruler_jobs.txt`

## Description

Wardens ensure laws and justice are meted out accurately.

## Modifiers

- **Planet Modifier:**
  - +5 Stability
  - -30 Crime
  - +1000 Amenities
- **Country Modifier:**
  - +0% Empire Size from Districts
  - +0.25 Leader Capacity

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is free
- Is not being purged
- Is not being assimilated
- Is sapient

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 1000
- **Less likely (x0.01)** if Has Citizenship Rights:
- **More likely (x1.5)** if Is Ruler Material:
- **Less likely (x0.5)** if Poor Ruler Material:

## Provided by (6)

Buildings, districts and deposits whose modifiers add this job (`job_warden_add`):

### Buildings (6)

- [Prison Headquarters I](https://www.stnewhorizons.org/ai/buildings/building_penal_capital_2.md) (`building_penal_capital_2`): +100 (planet modifier)
- [Prison Headquarters II](https://www.stnewhorizons.org/ai/buildings/building_penal_capital_3.md) (`building_penal_capital_3`): +200 (planet modifier)
- [Prison Headquarters III](https://www.stnewhorizons.org/ai/buildings/building_penal_capital_4.md) (`building_penal_capital_4`): +300 (planet modifier)
- [Rura Penthe Penal HQ](https://www.stnewhorizons.org/ai/buildings/building_penal_capital_rure_2.md) (`building_penal_capital_rure_2`): +100 (planet modifier)
- [Rura Penthe Penal Complex](https://www.stnewhorizons.org/ai/buildings/building_penal_capital_rure_3.md) (`building_penal_capital_rure_3`): +200 (planet modifier)
- [Rura Penthe Penal Citadel](https://www.stnewhorizons.org/ai/buildings/building_penal_capital_rure_4.md) (`building_penal_capital_rure_4`): +300 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
