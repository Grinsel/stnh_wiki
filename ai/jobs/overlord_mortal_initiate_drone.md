# Overlord Mortal Initiate Drone

- **Type:** Job
- **ID:** `overlord_mortal_initiate_drone`
- **Listed in:** [Jobs > simple_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=overlord_mortal_initiate_drone](https://www.stnewhorizons.org/economy.html?tab=jobs&select=overlord_mortal_initiate_drone)

## Info

- **Category:** `simple_drone`
- **Capped by Modifier:** Yes
- **Icon:** `job_mortal_initiate`
- **File:** `08_overlord_jobs.txt`

## Description

The customs of our Overlord may seem strange and mysterious, yet we are to be a part of them. A few of our drones have been designated to join what the Overlord calls 'a study of life', one which concludes with their willing sacrifice.

## Resources

What this job produces and consumes:

- Category: Overlord Mortal Initiates
- **Produces:**
  - +2 Unity
  - +1 Society Research

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Society Research](https://www.stnewhorizons.org/ai/resources/society_research.md) (`society_research`) +1, [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +2

## Modifiers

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
- Is free
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- Is Robotic Species: **no**
- **Not:** Has trait **Zombie**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 200

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
