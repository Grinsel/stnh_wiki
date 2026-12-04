# Prey Warden

- **Type:** Job
- **ID:** `enforcer_hirogen`
- **Listed in:** [Jobs > specialist](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=enforcer_hirogen](https://www.stnewhorizons.org/economy.html?tab=jobs&select=enforcer_hirogen)

## Info

- **Category:** `specialist`
- **Capped by Modifier:** No
- **Icon:** `job_enforcer`
- **File:** `STH_jobs.txt`

## Description

The Prey Wardens ensure that worthy prey are cared for before the next great hunt, as well as ensure that none escape their enclosures.

## Resources

What this job produces and consumes:

- Category: Enforcer Jobs
- **Upkeep:**
  - **Trigger:**
    - Has active modifier **Anti-Crime Campaign**
  - +2 Energy Credits
- **Produces:**
  - +2 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +2
- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -2
- **Modifies resources (1):**
  - +25 Output of [Luxuries](https://www.stnewhorizons.org/ai/resources/sr_luxuries.md) (`sr_luxuries`) (`planet_livestock_sr_luxuries_produces_add`, planet modifier)

## Modifiers

- **Planet Modifier:**
  - -25 Crime
  - +5 Stability
  - -0.05 Pop Cat Slave Political Power
  - +25 Livestock Sr Luxuries Production
- **Triggered Planet Modifier:**
  - **Potential:**
    - *Always*
  - +200 Amenities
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

- Base priority: 1000
- **More likely (x2)** if Is Strong Species:
- **Less likely (x0.1)** if Is Weak Species:
- **Less likely (x0.001)** if Has Citizenship Rights:
- **Less likely (x0.8)** if
  - Is enslaved
  - **Has Slavery Type:**
    - Type: Indentured Servitude

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_enforcer_hirogen_add`):

### Buildings (1)

- [Worthy Prey Reserve](https://www.stnewhorizons.org/ai/buildings/building_hirogen_worthy_prey_reserve.md) (`building_hirogen_worthy_prey_reserve`): +100 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
