# Head Researcher

- **Type:** Job
- **ID:** `head_researcher`
- **Listed in:** [Jobs > ruler](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=head_researcher](https://www.stnewhorizons.org/economy.html?tab=jobs&select=head_researcher)

## Info

- **Category:** `ruler`
- **Capped by Modifier:** No
- **Icon:** `job_researcher`
- **File:** `STH_ruler_jobs.txt`

## Description

Within certain societies, the heads of research often control a large amount of political and military power.

## Resources

What this job produces and consumes:

- Category: Researcher Jobs
- **Produces:**
  - +2 Unity
  - +5 Physics Research
  - +5 Society Research
  - +5 Engineering Research

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Engineering Research](https://www.stnewhorizons.org/ai/resources/engineering_research.md) (`engineering_research`) +5, [Physics Research](https://www.stnewhorizons.org/ai/resources/physics_research.md) (`physics_research`) +5, [Society Research](https://www.stnewhorizons.org/ai/resources/society_research.md) (`society_research`) +5, [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +2

## Modifiers

- **Country Modifier:**
  - +0.25 Leader Capacity

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is free
- Is not being purged
- Is not being assimilated
- Is sapient

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 1000
- Mult: Value:Job Weights Research Modifier
- `JOB = true`
- `head_researcher = true`
- Mult: Value:Job Weights Modifier
- `JOB = true`
- `head_researcher = true`
- `RESOURCE = true`
- `unity = true`
- `FACTOR = true`
- `0.25 = true`
- Mult: Value:Scripted Modifier Job Weight Mult
- `MODIFIER = true`
- `pop_job_amenities_mult = true`
- **Less likely (x0.01)** if Has Citizenship Rights:
- **More likely (x1.5)** if Is Ruler Material:
- **Less likely (x0.5)** if Poor Ruler Material:
- **More likely (x1.2)** if Is Materialist Pop Group:
- **More likely (x2)** if Is Intelligent Species:

## Provided by (19)

Buildings, districts and deposits whose modifiers add this job (`job_head_researcher_add`):

### Buildings (17)

- [Cetacean Research Centre](https://www.stnewhorizons.org/ai/buildings/building_cetacean_centre_1.md) (`building_cetacean_centre_1`): +100 (planet modifier)
- [Cetacean Operations Centre](https://www.stnewhorizons.org/ai/buildings/building_cetacean_centre_2.md) (`building_cetacean_centre_2`): +200 (planet modifier)
- [Daystrom Institute of Technology](https://www.stnewhorizons.org/ai/buildings/building_daystrom_institute.md) (`building_daystrom_institute`): +200 (planet modifier)
- [Galactic Research Institute](https://www.stnewhorizons.org/ai/buildings/building_galactic_institute_1.md) (`building_galactic_institute_1`): +200 (planet modifier)
- [Bajoran Central Archives](https://www.stnewhorizons.org/ai/buildings/building_galactic_institute_BAJ.md) (`building_galactic_institute_BAJ`): +200 (planet modifier)
- [Cardassian Science Ministry](https://www.stnewhorizons.org/ai/buildings/building_galactic_institute_CAR.md) (`building_galactic_institute_CAR`): +200 (planet modifier)
- [Tycho Laboratories](https://www.stnewhorizons.org/ai/buildings/building_galactic_institute_earth.md) (`building_galactic_institute_earth`): +200 (planet modifier)
- [Romulan Ministry of Science](https://www.stnewhorizons.org/ai/buildings/building_galactic_institute_ROM.md) (`building_galactic_institute_ROM`): +200 (planet modifier)
- [Trill Science Ministry](https://www.stnewhorizons.org/ai/buildings/building_galactic_institute_TRI.md) (`building_galactic_institute_TRI`): +200 (planet modifier)
- [Circle of Science](https://www.stnewhorizons.org/ai/buildings/building_galactic_institute_VOT.md) (`building_galactic_institute_VOT`): +200 (planet modifier)
- [Vulcan Science Council](https://www.stnewhorizons.org/ai/buildings/building_galactic_institute_VUL.md) (`building_galactic_institute_VUL`): +200 (planet modifier)
- [Memory Alpha](https://www.stnewhorizons.org/ai/buildings/building_memory_alpha.md) (`building_memory_alpha`): +300 (planet modifier)
- [Campus Centre](https://www.stnewhorizons.org/ai/buildings/building_university_capital_2.md) (`building_university_capital_2`): +100 (planet modifier)
- [Campus Complex](https://www.stnewhorizons.org/ai/buildings/building_university_capital_3.md) (`building_university_capital_3`): +100 (planet modifier)
- [Campus Capital](https://www.stnewhorizons.org/ai/buildings/building_university_capital_4.md) (`building_university_capital_4`): +100 (planet modifier)
- [Campus Nexus](https://www.stnewhorizons.org/ai/buildings/building_university_capital_5.md) (`building_university_capital_5`): +100 (planet modifier)
- [Temporal Communication Centre](https://www.stnewhorizons.org/ai/buildings/space_building_temporal_1.md) (`space_building_temporal_1`): +200 (planet modifier)

### Deposits (2)

- [Starfleet Academy](https://www.stnewhorizons.org/ai/deposits/d_starfleet_academy.md) (`d_starfleet_academy`): +100 (planet modifier)
- [University of Alpha Centauri](https://www.stnewhorizons.org/ai/deposits/d_university_alpha_centauri.md) (`d_university_alpha_centauri`): +100 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
