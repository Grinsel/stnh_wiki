# Doctor

- **Type:** Job
- **ID:** `healthcare`
- **Listed in:** [Jobs > specialist](index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=healthcare](https://www.stnewhorizons.org/economy.html?tab=jobs&select=healthcare)

## Info

- **Category:** `specialist`
- **Capped by Modifier:** No
- **Icon:** `job_healthcare`
- **File:** `STH_specialist_jobs.txt`

## Description

The healthcare of a population is in the hands of teams of doctors.

## Resources

What this job produces and consumes:

- Category: Healthcare Jobs
- **Produces:**
  - **Trigger:**
    - The owner exists
    - **The owner:**
      - Has policy: *"policy_flag_health_university"*
  - +2 Society Research

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Society Research](../resources/society_research.md) (`society_research`) +2

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- Medical Job Check Trigger: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 10
- **Less likely (x0.2)** if Has Citizenship Rights:
- **Less likely (x0.1)** if Can Take Servant Job:
- **More likely (x3)** if Has trait **Emergency Medical Hologram**
- **More likely (x1.1)** if
  - Has trait **Charismatic** OR Has trait **Intelligent** OR Has trait **Logical**
- **Less likely (x0.8)** if
  - Is enslaved
  - **Has Slavery Type:**
    - Type: Indentured Servitude

## Provided by (29)

Buildings, districts and deposits whose modifiers add this job (`job_healthcare_add`):

### Buildings (29)

- [Frontier Hospital](../buildings/building_frontier_clinic_1.md) (`building_frontier_clinic_1`): +100 (triggered planet modifier, only while its condition is met)
- [Vogt Clinic](../buildings/building_frontier_clinic_1_acamar.md) (`building_frontier_clinic_1_acamar`): +100 (triggered planet modifier, only while its condition is met)
- [Ilvian Medical Complex](../buildings/building_frontier_clinic_1_bajor.md) (`building_frontier_clinic_1_bajor`): +100 (triggered planet modifier, only while its condition is met)
- [Starfleet Medical](../buildings/building_frontier_clinic_1_earth.md) (`building_frontier_clinic_1_earth`): +100 (triggered planet modifier, only while its condition is met)
- [Sheliak Medical Centre](../buildings/building_frontier_clinic_1_sheliak.md) (`building_frontier_clinic_1_sheliak`): +100 (planet modifier)
- [Tholian Crystal Healing Clinic](../buildings/building_frontier_clinic_1_tholian.md) (`building_frontier_clinic_1_tholian`): +100 (planet modifier)
- [Vulcan Medical Institute](../buildings/building_frontier_clinic_1_vulcan.md) (`building_frontier_clinic_1_vulcan`): +100 (triggered planet modifier, only while its condition is met)
- [Hospital Complex](../buildings/building_frontier_clinic_2.md) (`building_frontier_clinic_2`): +200 (triggered planet modifier, only while its condition is met)
- [Vogt Health Centre](../buildings/building_frontier_clinic_2_acamar.md) (`building_frontier_clinic_2_acamar`): +200 (triggered planet modifier, only while its condition is met)
- [Ilvian Healthcare Hub](../buildings/building_frontier_clinic_2_bajor.md) (`building_frontier_clinic_2_bajor`): +200 (triggered planet modifier, only while its condition is met)
- [Starfleet Advanced Medical Unit](../buildings/building_frontier_clinic_2_earth.md) (`building_frontier_clinic_2_earth`): +200 (triggered planet modifier, only while its condition is met)
- [Sheliak Regenerative Centre](../buildings/building_frontier_clinic_2_sheliak.md) (`building_frontier_clinic_2_sheliak`): +200 (planet modifier)
- [Tholian Crystal Regeneration Centre](../buildings/building_frontier_clinic_2_tholian.md) (`building_frontier_clinic_2_tholian`): +200 (planet modifier)
- [Vulcan Advanced Healing Centre](../buildings/building_frontier_clinic_2_vulcan.md) (`building_frontier_clinic_2_vulcan`): +200 (triggered planet modifier, only while its condition is met)
- [Psycho-Neural Medical Complex](../buildings/building_frontier_clinic_3.md) (`building_frontier_clinic_3`): +300 (triggered planet modifier, only while its condition is met)
- [Vogt Institute of Health](../buildings/building_frontier_clinic_3_acamar.md) (`building_frontier_clinic_3_acamar`): +300 (triggered planet modifier, only while its condition is met)
- [Ilvian Bio-Molecular Research Centre](../buildings/building_frontier_clinic_3_bajor.md) (`building_frontier_clinic_3_bajor`): +300 (triggered planet modifier, only while its condition is met)
- [Starfleet Cybernetic & Organics Centre](../buildings/building_frontier_clinic_3_earth.md) (`building_frontier_clinic_3_earth`): +300 (triggered planet modifier, only while its condition is met)
- [Sheliak Institute of Cellular Reconstruction](../buildings/building_frontier_clinic_3_sheliak.md) (`building_frontier_clinic_3_sheliak`): +300 (planet modifier)
- [Tholian Crystalline Integrity Institute](../buildings/building_frontier_clinic_3_tholian.md) (`building_frontier_clinic_3_tholian`): +300 (planet modifier)
- [Vulcan Inter-Species Medical Academy](../buildings/building_frontier_clinic_3_vulcan.md) (`building_frontier_clinic_3_vulcan`): +300 (triggered planet modifier, only while its condition is met)
- [Long-Term Medical Holographic Programme](../buildings/building_frontier_clinic_4.md) (`building_frontier_clinic_4`): +400 (triggered planet modifier, only while its condition is met)
- [Vogt Bio-Genetics Centre](../buildings/building_frontier_clinic_4_acamar.md) (`building_frontier_clinic_4_acamar`): +400 (triggered planet modifier, only while its condition is met)
- [Ilvian Transcendent Healing Complex](../buildings/building_frontier_clinic_4_bajor.md) (`building_frontier_clinic_4_bajor`): +400 (triggered planet modifier, only while its condition is met)
- [Starfleet Universal Health Directorate](../buildings/building_frontier_clinic_4_earth.md) (`building_frontier_clinic_4_earth`): +400 (triggered planet modifier, only while its condition is met)
- [Sheliak Prime Regeneration Nexus](../buildings/building_frontier_clinic_4_sheliak.md) (`building_frontier_clinic_4_sheliak`): +400 (planet modifier)
- [Tholian Integral Vitality Institute](../buildings/building_frontier_clinic_4_tholian.md) (`building_frontier_clinic_4_tholian`): +400 (planet modifier)
- [Vulcan Bio-Harmonics Centre](../buildings/building_frontier_clinic_4_vulcan.md) (`building_frontier_clinic_4_vulcan`): +400 (triggered planet modifier, only while its condition is met)
- [Genetics Laboratory](../buildings/building_gene_clinic.md) (`building_gene_clinic`): +100 (triggered planet modifier, only while its condition is met)

---

[Jobs index](index.md) | [All areas](../index.md)
