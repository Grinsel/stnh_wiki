# Admiral

- **Type:** Job
- **ID:** `admiral`
- **Listed in:** [Jobs > ruler](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=admiral](https://www.stnewhorizons.org/economy.html?tab=jobs&select=admiral)

## Info

- **Category:** `ruler`
- **Capped by Modifier:** No
- **Icon:** `job_soldier`
- **File:** `STH_jobs.txt`

## Description

The admiralty ensures the fleet is well supplied and crewed.

## Resources

What this job produces and consumes:

- Category: Soldier Jobs
- **Produces:**
  - **Trigger:**
    - Job Is Cardassian: **no**
  - +10 Trained Officers
  - +2 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Trained Officers](https://www.stnewhorizons.org/ai/resources/sr_crew.md) (`sr_crew`) +10, [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +2

## Modifiers

- **Planet Modifier:**
  - -5 Crime
- **Country Modifier:**
  - +0.11 Naval Capacity
- **Triggered Planet Modifier:**
  - **Potential:**
    - **The planet:**
      - Job Is Ufp Earth: **yes**
  - **Modifier:**
    - +5 Stability
- **Triggered Country Modifier:**
  - **Potential:**
    - **The planet:**
      - The owner exists
      - **The owner:**
        - Country flag *"sth_job_bonus_order_4"* is set
  - **Modifier:**
    - +0% Empire Size from Districts
    - +0.25 Leader Capacity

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

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 1000
- **Less likely (x0.01)** if Has Citizenship Rights:
- **More likely (x1.5)** if Is Ruler Material:
- **Less likely (x0.5)** if Poor Ruler Material:
- **More likely (x2)** if Is Strong Species:
- **Less likely (x0.1)** if Is Weak Species:

## Provided by (23)

Buildings, districts and deposits whose modifiers add this job (`job_admiral_add`):

### Buildings (22)

- [Presidential Palace](https://www.stnewhorizons.org/ai/buildings/building_capital_confederacy_3.md) (`building_capital_confederacy_3`): +200 (planet modifier)
- [Presidential Complex](https://www.stnewhorizons.org/ai/buildings/building_capital_confederacy_4.md) (`building_capital_confederacy_4`): +300 (planet modifier)
- [Presidential Mega-Complex](https://www.stnewhorizons.org/ai/buildings/building_capital_confederacy_5.md) (`building_capital_confederacy_5`): +400 (planet modifier)
- [Imperial Palace](https://www.stnewhorizons.org/ai/buildings/building_capital_terran_3.md) (`building_capital_terran_3`): +200 (planet modifier)
- [Imperial Complex](https://www.stnewhorizons.org/ai/buildings/building_capital_terran_4.md) (`building_capital_terran_4`): +300 (planet modifier)
- [Imperial Mega-Complex](https://www.stnewhorizons.org/ai/buildings/building_capital_terran_5.md) (`building_capital_terran_5`): +400 (planet modifier)
- [Gorn Harvesting Compounds](https://www.stnewhorizons.org/ai/buildings/building_harvesting_gorn_1.md) (`building_harvesting_gorn_1`): +100 (planet modifier)
- [Detapa Council Chambers](https://www.stnewhorizons.org/ai/buildings/building_high_command_1.md) (`building_high_command_1`): +300 (planet modifier)
- [Utopia Planitia Fleet Yards](https://www.stnewhorizons.org/ai/buildings/building_mars_utopia_planitia.md) (`building_mars_utopia_planitia`): +100 (planet modifier)
- [Confederate Command](https://www.stnewhorizons.org/ai/buildings/building_naval_HQ_1_breen.md) (`building_naval_HQ_1_breen`): +100 (planet modifier)
- [Central Command HQ](https://www.stnewhorizons.org/ai/buildings/building_naval_HQ_1_cardassian.md) (`building_naval_HQ_1_cardassian`): +100 (planet modifier)
- [Confederation Corp Command](https://www.stnewhorizons.org/ai/buildings/building_naval_HQ_1_confederacy.md) (`building_naval_HQ_1_confederacy`): +200 (planet modifier)
- [Order of the Bat'leth HQ](https://www.stnewhorizons.org/ai/buildings/building_naval_HQ_1_klingon.md) (`building_naval_HQ_1_klingon`): +100 (planet modifier)
- [Romulan Navy HQ](https://www.stnewhorizons.org/ai/buildings/building_naval_HQ_1_romulan.md) (`building_naval_HQ_1_romulan`): +100 (planet modifier)
- [Son'a Command](https://www.stnewhorizons.org/ai/buildings/building_naval_HQ_1_sona.md) (`building_naval_HQ_1_sona`): +200 (planet modifier)
- [Starfleet HQ](https://www.stnewhorizons.org/ai/buildings/building_naval_HQ_1_starfleet.md) (`building_naval_HQ_1_starfleet`): +200 (planet modifier)
- [Imperial Starfleet HQ](https://www.stnewhorizons.org/ai/buildings/building_naval_HQ_1_terran.md) (`building_naval_HQ_1_terran`): +200 (planet modifier)
- [Vulcan High Command](https://www.stnewhorizons.org/ai/buildings/building_naval_HQ_1_vulcan.md) (`building_naval_HQ_1_vulcan`): +100 (planet modifier)
- [Imperial Intelligence HQ](https://www.stnewhorizons.org/ai/buildings/building_secret_1_terran.md) (`building_secret_1_terran`): +100 (planet modifier)
- [Renovated Imperial Intelligence HQ](https://www.stnewhorizons.org/ai/buildings/building_secret_2_terran.md) (`building_secret_2_terran`): +200 (planet modifier)
- [Enhanced Imperial Intelligence HQ](https://www.stnewhorizons.org/ai/buildings/building_secret_3_terran.md) (`building_secret_3_terran`): +300 (planet modifier)
- [Tribute to Humankind](https://www.stnewhorizons.org/ai/buildings/building_tribute_humanity.md) (`building_tribute_humanity`): +200 (planet modifier)

### Deposits (1)

- [Starfleet Command Ruins](https://www.stnewhorizons.org/ai/deposits/d_starfleet_hq_ruins.md) (`d_starfleet_hq_ruins`): -100 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
