# Gunner

- **Type:** Job
- **ID:** `soldier_gunner`
- **Listed in:** [Jobs > worker](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=soldier_gunner](https://www.stnewhorizons.org/economy.html?tab=jobs&select=soldier_gunner)

## Info

- **Category:** `worker`
- **Capped by Modifier:** No
- **Icon:** `job_soldier`
- **File:** `STH_soldier_jobs.txt`

## Description

A soldier whose life is satisfied by watching the skies and bringing down enemy aircraft.

## Resources

What this job produces and consumes:

- Category: Soldier Jobs
- **Produces:**
  - +1 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +1

## Modifiers

- **Planet Modifier:**
  - +1 Defense Armies
- **Country Modifier:**
  - +0.55 Naval Capacity
- **Triggered Planet Modifier:**
  - **Potential:**
    - **The planet:**
      - Has active modifier **Martial Law**
  - **Modifier:**
    - +5 Stability
- **Triggered Country Modifier:**
  - +0.55 Naval Capacity
  - Mult: Modifier:Pop Job Naval Add

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- Is Shackled Holo: **no**
- **Hidden Trigger:**
  - The owner exists
- **The owner:**
  - Does not have a drone authority

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 100
- **More likely (x3)** if Is Strong Species:
- **Less likely (x0.75)** if Is Weak Species:

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
