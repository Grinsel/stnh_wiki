# Talosian Observer

- **Type:** Job
- **ID:** `talos_observer`
- **Listed in:** [Jobs > ruler](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=talos_observer](https://www.stnewhorizons.org/economy.html?tab=jobs&select=talos_observer)

## Info

- **Category:** `ruler`
- **Capped by Modifier:** No
- **Icon:** `job_telepath`
- **File:** `STH_jobs.txt`

## Description

The observers tend to the Menagerie, seeking a species to repopulate the planet.

## Resources

What this job produces and consumes:

- Category: Telepath Jobs
- **Upkeep:**
  - **Trigger:**
    - Has active modifier **Anti-Crime Campaign**
  - +2 Energy Credits
- **Produces:**
  - +4 Unity
  - +3 Physics Research
  - +3 Society Research
  - +3 Engineering Research

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Engineering Research](https://www.stnewhorizons.org/ai/resources/engineering_research.md) (`engineering_research`) +3, [Physics Research](https://www.stnewhorizons.org/ai/resources/physics_research.md) (`physics_research`) +3, [Society Research](https://www.stnewhorizons.org/ai/resources/society_research.md) (`society_research`) +3, [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +4
- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -2

## Modifiers

- **Planet Modifier:**
  - -35 Crime
  - +5 Stability
- **Country Modifier:**
  - +0.11 Naval Capacity
- **Triggered Planet Modifier:**
  - **Potential:**
    - **The owner:**
      - Country flag *"sth_job_bonus_domination_judgment_corps"* is set
  - **Modifier:**
    - -5 Crime
- **Triggered Country Modifier:**
  - +0.11 Naval Capacity
  - Mult: Modifier:Pop Job Naval Add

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
- Species class is **Humanoid**
- The planet exists
- **The planet:**
  - Has building **The Menagerie**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 5000

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_talos_observer_add`):

### Buildings (1)

- [The Menagerie](https://www.stnewhorizons.org/ai/buildings/building_menagerie_capital_5.md) (`building_menagerie_capital_5`): +400 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
