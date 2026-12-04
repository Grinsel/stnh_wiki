# Changeling Infiltrator

- **Type:** Job
- **ID:** `founder_infiltrator`
- **Listed in:** [Jobs > specialist](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=founder_infiltrator](https://www.stnewhorizons.org/economy.html?tab=jobs&select=founder_infiltrator)

## Info

- **Category:** `specialist`
- **Capped by Modifier:** No
- **Icon:** `job_enforcer`
- **File:** `STH_jobs.txt`

## Description

Operating in secret, a handful of changelings can control the very fabric of galactic diplomacy.

## Modifiers

- **Country Modifier:**
  - +10 Country Subject Trust Cap Add
  - +0.1 Country Trust Growth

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
- **The species:**
  - Species flag *"changeling_species"* is set
- The owner exists
- **The owner:**
  - Is Dominion Job Empire: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 0.01

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_founder_infiltrator_add`):

### Buildings (1)

- [Dominion Security Division](https://www.stnewhorizons.org/ai/buildings/building_secret_1_dominion.md) (`building_secret_1_dominion`): +500 (triggered planet modifier, only while its condition is met)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
