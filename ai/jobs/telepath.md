# Telepath

- **Type:** Job
- **ID:** `telepath`
- **Listed in:** [Jobs > specialist](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=telepath](https://www.stnewhorizons.org/economy.html?tab=jobs&select=telepath)

## Info

- **Category:** `specialist`
- **Capped by Modifier:** No
- **Icon:** `job_telepath`
- **File:** `STH_jobs.txt`

## Description

Telepathic members of the police force can be used to detect the intent to commit crimes before they even occur.

## Resources

What this job produces and consumes:

- Category: Telepath Jobs
- **Upkeep:**
  - **Trigger:**
    - Has active modifier **Anti-Crime Campaign**
  - +2 Energy Credits
- **Produces:**
  - +3 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +3
- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -2

## Modifiers

- **Planet Modifier:**
  - -35 Crime
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Country flag *"sth_job_bonus_domination_judgment_corps"* is set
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

- Has trait **Psionic** OR Has trait **Telepaths**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 10
- **Blocked** if Is Telepathic Species:
- **Less likely (x0.1)** if Can Take Servant Job:
- **Less likely (x0.8)** if
  - Is enslaved
  - **Has Slavery Type:**
    - Type: Indentured Servitude

## Provided by (2)

Buildings, districts and deposits whose modifiers add this job (`job_telepath_add`):

### Buildings (2)

- [Psionic Crime Detection Centre](https://www.stnewhorizons.org/ai/buildings/building_police_4.md) (`building_police_4`): +100 (planet modifier)
- [Enhanced Imperial Intelligence HQ](https://www.stnewhorizons.org/ai/buildings/building_secret_3_terran.md) (`building_secret_3_terran`): +100 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
