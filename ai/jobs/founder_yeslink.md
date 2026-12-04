# Great Link

- **Type:** Job
- **ID:** `founder_yeslink`
- **Listed in:** [Jobs > ruler](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=founder_yeslink](https://www.stnewhorizons.org/economy.html?tab=jobs&select=founder_yeslink)

## Info

- **Category:** `ruler`
- **Capped by Modifier:** No
- **Icon:** `job_administrator`
- **File:** `STH_jobs.txt`

## Description

As part of the link, Founders are one.

## Resources

What this job produces and consumes:

- Category: Administrator Jobs
- **Produces:**
  - +3.5 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +3.5
- **Modifies resources (1):**
  - +1% Output of [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) (`country_unity_produces_mult`, country modifier)

## Modifiers

- **Planet Modifier:**
  - -10 Crime
- **Country Modifier:**
  - +0% Empire Size from Pops
  - +1% Unity Production
- **Triggered Planet Modifier:**
  - **Potential:**
    - **The planet:**
      - The owner exists
      - **The owner:**
        - Country flag *"changling_now_produce_trade"* is set
  - **Modifier:**
    - +2% Buildings Consumer Goods Production
- **Triggered Country Modifier:**
  - **Potential:**
    - **The planet:**
      - The owner exists
      - **The owner:**
        - Country flag *"sth_job_bonus_victory_3"* is set
  - **Modifier:**
    - +0% Empire Size from Pops
    - +1% Unity Production
    - +0.11 Naval Capacity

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
- **The species:**
  - Species flag *"changeling_species"* is set
- The owner exists
- **The owner:**
  - Is Dominion Job Empire: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 50000

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_founder_yeslink_add`):

### Districts (1)

- [The Great Link](https://www.stnewhorizons.org/ai/districts/district_great_link.md) (`district_great_link`): +200 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
