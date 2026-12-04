# Security Officer

- **Type:** Job
- **ID:** `enforcer`
- **Listed in:** [Jobs > specialist](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=enforcer](https://www.stnewhorizons.org/economy.html?tab=jobs&select=enforcer)

## Info

- **Category:** `specialist`
- **Capped by Modifier:** No
- **Icon:** `job_enforcer`
- **File:** `STH_specialist_jobs.txt`

## Description

Police Officers are employed by the government to enforce the law.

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

## Modifiers

- **Planet Modifier:**
  - -15 Crime
  - +5 Stability
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Job Is Romulan: OR Job Is Cardassian:
  - **Modifier:**
    - -5 Crime

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- Battle Thrall Job Check Trigger: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 10
- Mult: Value:Scripted Modifier Job Weight Mult
- `MODIFIER = true`
- `pop_job_crime_mult = true`
- **Less likely (x0.2)** if Has Citizenship Rights:
- **Less likely (x0.1)** if Can Take Servant Job:
- **More likely (x50)** if
  - The planet exists
  - **The planet:**
    - Crime: more than 20
- **More likely (x5)** if
  - The planet exists
  - **The planet:**
    - Crime: more than 50
- **Less likely (x0.8)** if
  - Is enslaved
  - **Has Slavery Type:**
    - Type: Indentured Servitude

## Provided by (18)

Buildings, districts and deposits whose modifiers add this job (`job_enforcer_add`):

### Buildings (18)

- [Presidential Complex](https://www.stnewhorizons.org/ai/buildings/building_capital_confederacy_4.md) (`building_capital_confederacy_4`): +100 (planet modifier)
- [Presidential Mega-Complex](https://www.stnewhorizons.org/ai/buildings/building_capital_confederacy_5.md) (`building_capital_confederacy_5`): +200 (planet modifier)
- [Imperial Complex](https://www.stnewhorizons.org/ai/buildings/building_capital_terran_4.md) (`building_capital_terran_4`): +100 (planet modifier)
- [Imperial Mega-Complex](https://www.stnewhorizons.org/ai/buildings/building_capital_terran_5.md) (`building_capital_terran_5`): +200 (planet modifier)
- [Aegis Complex](https://www.stnewhorizons.org/ai/buildings/building_fe_stronghold.md) (`building_fe_stronghold`): +500 (planet modifier)
- [Labour Camp](https://www.stnewhorizons.org/ai/buildings/building_labor_camp_1.md) (`building_labor_camp_1`): +200 (triggered planet modifier, only while its condition is met)
- [Rura Penthe Penal HQ](https://www.stnewhorizons.org/ai/buildings/building_penal_capital_rure_2.md) (`building_penal_capital_rure_2`): +100 (planet modifier)
- [Rura Penthe Penal Complex](https://www.stnewhorizons.org/ai/buildings/building_penal_capital_rure_3.md) (`building_penal_capital_rure_3`): +200 (planet modifier)
- [Rura Penthe Penal Citadel](https://www.stnewhorizons.org/ai/buildings/building_penal_capital_rure_4.md) (`building_penal_capital_rure_4`): +300 (planet modifier)
- [Policing System](https://www.stnewhorizons.org/ai/buildings/building_police_1.md) (`building_police_1`): +200 (triggered planet modifier, only while its condition is met)
- [Rehabilitation and Re-Education Centre](https://www.stnewhorizons.org/ai/buildings/building_police_2.md) (`building_police_2`): +300 (triggered planet modifier, only while its condition is met)
- [Psychotectic Rehabilitation Centre](https://www.stnewhorizons.org/ai/buildings/building_police_3.md) (`building_police_3`): +400 (triggered planet modifier, only while its condition is met)
- [Psionic Crime Detection Centre](https://www.stnewhorizons.org/ai/buildings/building_police_4.md) (`building_police_4`): +500 (triggered planet modifier, only while its condition is met)
- [Obsidian Order HQ](https://www.stnewhorizons.org/ai/buildings/building_secret_1_cardassian.md) (`building_secret_1_cardassian`): +100 (planet modifier)
- [Starfleet Intelligence HQ](https://www.stnewhorizons.org/ai/buildings/building_secret_1_starfleet.md) (`building_secret_1_starfleet`): +100 (planet modifier)
- [Renovated Obsidian Order HQ](https://www.stnewhorizons.org/ai/buildings/building_secret_2_cardassian.md) (`building_secret_2_cardassian`): +200 (planet modifier)
- [Advanced Starfleet Intelligence HQ](https://www.stnewhorizons.org/ai/buildings/building_secret_2_starfleet.md) (`building_secret_2_starfleet`): +200 (planet modifier)
- [Enhanced Obsidian Order HQ](https://www.stnewhorizons.org/ai/buildings/building_secret_3_cardassian.md) (`building_secret_3_cardassian`): +300 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
