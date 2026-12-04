# EMH

- **Type:** Job
- **ID:** `holo_healthcare`
- **Listed in:** [Jobs > specialist](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=holo_healthcare](https://www.stnewhorizons.org/economy.html?tab=jobs&select=holo_healthcare)

## Info

- **Category:** `specialist`
- **Capped by Modifier:** No
- **Icon:** `job_healthcare`
- **File:** `STH_holo_jobs.txt`

## Description

Emergency Medical Holograms supplement a staff of doctors and healthcare professionals to care for their patients.

## Resources

What this job produces and consumes:

- Category: Healthcare Jobs
- **Produces:**
  - **Trigger:**
    - The owner exists
    - **The owner:**
      - Has policy: *"policy_flag_health_university"*
  - +5 Society Research

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Society Research](https://www.stnewhorizons.org/ai/resources/society_research.md) (`society_research`) +5

## Modifiers

- **Planet Modifier:**
  - +30% Pop Growth
- **Triggered Planet Modifier:**
  - **Potential:**
    - *Always*
  - +400 Amenities
  - Mult: Value:Scripted Modifier Mult
  - `MODIFIER = true`
  - `pop_job_amenities_mult = true`

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is not being purged
- Is not being assimilated

## Possible

Further conditions for a pop to work this job (`possible`):

- Species class is **Hologram**
- **The owner:**
  - Has adopted tradition **Please state the nature...**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 10
- **Less likely (x0.2)** if Has Citizenship Rights:
- **Less likely (x0.1)** if Can Take Servant Job:
- **Less likely (x0.8)** if
  - Is enslaved
  - **Has Slavery Type:**
    - Type: Indentured Servitude
- **More likely (x5)** if Pop Group Has Trait: Emergency Medical Hologram

## Provided by (5)

Buildings, districts and deposits whose modifiers add this job (`job_holo_healthcare_add`):

### Buildings (5)

- [Cetacean Research Centre](https://www.stnewhorizons.org/ai/buildings/building_cetacean_centre_1.md) (`building_cetacean_centre_1`): +1 (triggered planet modifier, only while its condition is met)
- [Tholian Crystal Healing Clinic](https://www.stnewhorizons.org/ai/buildings/building_frontier_clinic_1_tholian.md) (`building_frontier_clinic_1_tholian`): +100 (triggered planet modifier, only while its condition is met)
- [Tholian Crystal Regeneration Centre](https://www.stnewhorizons.org/ai/buildings/building_frontier_clinic_2_tholian.md) (`building_frontier_clinic_2_tholian`): +200 (triggered planet modifier, only while its condition is met)
- [Tholian Crystalline Integrity Institute](https://www.stnewhorizons.org/ai/buildings/building_frontier_clinic_3_tholian.md) (`building_frontier_clinic_3_tholian`): +300 (triggered planet modifier, only while its condition is met)
- [Tholian Integral Vitality Institute](https://www.stnewhorizons.org/ai/buildings/building_frontier_clinic_4_tholian.md) (`building_frontier_clinic_4_tholian`): +400 (triggered planet modifier, only while its condition is met)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
