# Entertainer

- **Type:** Job
- **ID:** `entertainer`
- **Listed in:** [Jobs > specialist](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=entertainer](https://www.stnewhorizons.org/economy.html?tab=jobs&select=entertainer)

## Info

- **Category:** `specialist`
- **Capped by Modifier:** No
- **Icon:** `job_entertainer`
- **File:** `STH_specialist_jobs.txt`

## Description

An entertainer is someone who provides entertainment in many different forms, from comedy to acting to dance.

## Resources

What this job produces and consumes:

- Category: Entertainer Jobs
- **Upkeep:**
  - +1 Supplies
- **Produces:**
  - +2 Unity
  - +1 Trade

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Trade](https://www.stnewhorizons.org/ai/resources/trade.md) (`trade`) +1, [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +2
- **Upkeep:** [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) -1

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - *Always*
  - +800 Amenities
  - Mult: Value:Scripted Modifier Mult
  - `MODIFIER = true`
  - `pop_job_amenities_mult = true`
- **Triggered Country Modifier:**
  - **Potential:**
    - Has Unique Entertainer Tsunkate: OR Has Unique Entertainer Duelist:
  - +0.55 Naval Capacity

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- Entertainer Job Check Trigger: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 15
- Mult: Value:Job Weights Modifier
- `JOB = true`
- `entertainer = true`
- `RESOURCE = true`
- `unity = true`
- `FACTOR = true`
- `0.25 = true`
- Mult: Value:Scripted Modifier Job Weight Mult
- `MODIFIER = true`
- `pop_job_amenities_mult = true`
- **Less likely (x0.2)** if
  - Has Citizenship Rights: **no**
  - **Not:** Has trait **Mechanical**
- **More likely (x3)** if
  - Has trait **Domestic Protocols**
  - Is Non Sapient Robot: OR Sth Is Shackled Synthetic:
- **Less likely (x0.1)** if Is Domestic Servant:
- **+500 priority**

## Provided by (19)

Buildings, districts and deposits whose modifiers add this job (`job_entertainer_add`):

### Buildings (19)

- [Holo Suite Megacomplex](https://www.stnewhorizons.org/ai/buildings/building_ferengi_holosuite.md) (`building_ferengi_holosuite`): +200 (planet modifier)
- [Holo Suite Megacomplex](https://www.stnewhorizons.org/ai/buildings/building_ferengi_holosuite.md) (`building_ferengi_holosuite`): +300 (triggered planet modifier, only while its condition is met)
- [Entertainment Centre](https://www.stnewhorizons.org/ai/buildings/building_holodeck_1.md) (`building_holodeck_1`): +100 (planet modifier)
- [Combat Arena](https://www.stnewhorizons.org/ai/buildings/building_holodeck_1_combat.md) (`building_holodeck_1_combat`): +100 (planet modifier)
- [Tsunkatse Arena](https://www.stnewhorizons.org/ai/buildings/building_holodeck_1_tsunkate.md) (`building_holodeck_1_tsunkate`): +200 (planet modifier)
- [Holo-Theatre](https://www.stnewhorizons.org/ai/buildings/building_holodeck_2.md) (`building_holodeck_2`): +200 (planet modifier)
- [Gladiatorial Pit](https://www.stnewhorizons.org/ai/buildings/building_holodeck_2_combat.md) (`building_holodeck_2_combat`): +200 (planet modifier)
- [Tsunkatse Colosseum](https://www.stnewhorizons.org/ai/buildings/building_holodeck_2_tsunkate.md) (`building_holodeck_2_tsunkate`): +300 (planet modifier)
- [Holographic Centre](https://www.stnewhorizons.org/ai/buildings/building_holodeck_3.md) (`building_holodeck_3`): +300 (planet modifier)
- [The Colosseum](https://www.stnewhorizons.org/ai/buildings/building_holodeck_3_combat.md) (`building_holodeck_3_combat`): +300 (planet modifier)
- [Tsunkatse Primus](https://www.stnewhorizons.org/ai/buildings/building_holodeck_3_tsunkate.md) (`building_holodeck_3_tsunkate`): +400 (planet modifier)
- [Holosuite Entertainment Centre](https://www.stnewhorizons.org/ai/buildings/building_holodeck_4.md) (`building_holodeck_4`): +400 (planet modifier)
- [The Blood Dome](https://www.stnewhorizons.org/ai/buildings/building_holodeck_4_combat.md) (`building_holodeck_4_combat`): +400 (planet modifier)
- [Grand Games Complex](https://www.stnewhorizons.org/ai/buildings/building_holodeck_4_tsunkate.md) (`building_holodeck_4_tsunkate`): +500 (planet modifier)
- [The Great Link](https://www.stnewhorizons.org/ai/buildings/building_link_capital_2.md) (`building_link_capital_2`): +100 (planet modifier)
- [Resort Centre](https://www.stnewhorizons.org/ai/buildings/building_resort_capital_2.md) (`building_resort_capital_2`): +400 (planet modifier)
- [Resort Nexus](https://www.stnewhorizons.org/ai/buildings/building_resort_capital_3.md) (`building_resort_capital_3`): +400 (planet modifier)
- [Galactic Leisure Hub](https://www.stnewhorizons.org/ai/buildings/building_resort_capital_4.md) (`building_resort_capital_4`): +400 (planet modifier)
- [The Omni-Resort](https://www.stnewhorizons.org/ai/buildings/building_resort_capital_5.md) (`building_resort_capital_5`): +300 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
