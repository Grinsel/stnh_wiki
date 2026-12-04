# Section 31 Operative

- **Type:** Job
- **ID:** `enforcer_starfleet31`
- **Listed in:** [Jobs > specialist](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=enforcer_starfleet31](https://www.stnewhorizons.org/economy.html?tab=jobs&select=enforcer_starfleet31)

## Info

- **Category:** `specialist`
- **Capped by Modifier:** No
- **Icon:** `job_enforcer`
- **File:** `STH_specialist_jobs.txt`

## Description

The mysterious operatives from Section 31 will go to any lengths to ensure that Starfleet and her allies come out on top.

## Resources

What this job produces and consumes:

- Category: Enforcer Jobs
- **Upkeep:**
  - **Trigger:**
    - Has active modifier **Anti-Crime Campaign**
  - +4 Energy Credits
- **Produces:**
  - +4 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +4
- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -4

## Modifiers

- **Planet Modifier:**
  - -25 Crime
  - +1.5 Stability
  - +300 Amenities
- **Triggered Planet Modifier:**
  - **Potential:**
    - **The owner:**
      - Country flag *"sth_job_bonus_domination_judgment_corps"* is set
  - **Modifier:**
    - -20 Crime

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
- Battle Thrall Job Check Trigger: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 10
- Mult: Value:Scripted Modifier Job Weight Mult
- `MODIFIER = true`
- `pop_job_crime_mult = true`
- **More likely (x2)** if Is Strong Species:
- **Less likely (x0.1)** if Is Weak Species:
- **Less likely (x0.001)** if
  - Is enslaved
  - **Has Slavery Type:**
    - Type: Battle Thralls
- **More likely (x50)** if
  - The planet exists
  - **The planet:**
    - Crime: more than 20
- **More likely (x1.25)** if
  - The planet exists
  - **The planet:**
    - Crime: more than 50

## Provided by (2)

Buildings, districts and deposits whose modifiers add this job (`job_enforcer_starfleet31_add`):

### Buildings (2)

- [Confederacy Intelligence Agency HQ](https://www.stnewhorizons.org/ai/buildings/building_secret_1_confederacy.md) (`building_secret_1_confederacy`): +100 (planet modifier)
- [Section 31 Bureau](https://www.stnewhorizons.org/ai/buildings/building_secret_s31_starfleet.md) (`building_secret_s31_starfleet`): +200 (triggered planet modifier, only while its condition is met)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
