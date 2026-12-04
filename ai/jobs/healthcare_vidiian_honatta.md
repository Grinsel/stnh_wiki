# Honatta

- **Type:** Job
- **ID:** `healthcare_vidiian_honatta`
- **Listed in:** [Jobs > worker](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=healthcare_vidiian_honatta](https://www.stnewhorizons.org/economy.html?tab=jobs&select=healthcare_vidiian_honatta)

## Info

- **Category:** `worker`
- **Capped by Modifier:** No
- **Icon:** `job_livestock`
- **File:** `STH_jobs.txt`

## Description

Honatta harvest organs and biomatter from others, typically from corpses, to transplant into those suffering from the Phage.

## Resources

What this job produces and consumes:

- Category: Healthcare Jobs
- **Produces:**
  - **Trigger:**
    - The owner exists
    - **The owner:**
      - Has policy: *"policy_flag_health_university"*
  - +1 Society Research

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Society Research](https://www.stnewhorizons.org/ai/resources/society_research.md) (`society_research`) +1

## Modifiers

- **Planet Modifier:**
  - +100 Amenities
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Has policy: *"policy_flag_health_infrastructure"*
  - **Modifier:**
    - +100 Amenities

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- Species class is **Humanoid**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 10
- **Less likely (x0.2)** if Has Citizenship Rights:
- **Less likely (x0.1)** if Can Take Servant Job:
- **Less likely (x0.8)** if
  - Is enslaved
  - **Has Slavery Type:**
    - Type: Indentured Servitude

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_healthcare_vidiian_honatta_add`):

### Buildings (1)

- [Organ Storage Facility](https://www.stnewhorizons.org/ai/buildings/building_organ_storage_facility.md) (`building_organ_storage_facility`): +200 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
