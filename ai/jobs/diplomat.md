# Diplomat

- **Type:** Job
- **ID:** `diplomat`
- **Listed in:** [Jobs > specialist](index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=diplomat](https://www.stnewhorizons.org/economy.html?tab=jobs&select=diplomat)

## Info

- **Category:** `specialist`
- **Capped by Modifier:** No
- **Icon:** `job_entertainer`
- **File:** `STH_jobs.txt`

## Description

Diplomats are trusted with maintaining relations amongst the many different species of the galaxy.

## Resources

What this job produces and consumes:

- Category: Entertainer Jobs
- **Upkeep:**
  - +1 Supplies
- **Produces:**
  - +3 Unity
  - +1.5 Society Research
  - +3 Luxuries

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Society Research](../resources/society_research.md) (`society_research`) +1.5, [Luxuries](../resources/sr_luxuries.md) (`sr_luxuries`) +3, [Unity](../resources/unity.md) (`unity`) +3
- **Upkeep:** [Supplies](../resources/consumer_goods.md) (`consumer_goods`) -1

## Modifiers

- **Planet Modifier:**
  - +500 Amenities
- **Country Modifier:**
  - +0.05 Country Trust Growth

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- Is Shackled Holo: **no**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 25
- **Less likely (x0.1)** if
  - Is enslaved
  - **Has Slavery Type:**
    - Type: Indentured Servitude

## Provided by (5)

Buildings, districts and deposits whose modifiers add this job (`job_diplomat_add`):

### Buildings (4)

- [Embassy Centre](../buildings/building_embassy_capital_2.md) (`building_embassy_capital_2`): +600 (planet modifier)
- [Diplomatic Enclave](../buildings/building_embassy_capital_3.md) (`building_embassy_capital_3`): +600 (planet modifier)
- [Galactic Conclave](../buildings/building_embassy_capital_4.md) (`building_embassy_capital_4`): +600 (planet modifier)
- [The Grand Embassy Spire](../buildings/building_embassy_capital_5.md) (`building_embassy_capital_5`): +600 (planet modifier)

### Districts (1)

- [Diplomatic Quarters](../districts/district_research_spec_embassy_diplo.md) (`district_research_spec_embassy_diplo`): +200 (planet modifier)

---

[Jobs index](index.md) | [All areas](../index.md)
