# Soldier

- **Type:** Job
- **ID:** `soldier`
- **Listed in:** [Jobs > worker](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=soldier](https://www.stnewhorizons.org/economy.html?tab=jobs&select=soldier)

## Info

- **Category:** `worker`
- **Capped by Modifier:** No
- **Icon:** `job_soldier`
- **File:** `STH_soldier_jobs.txt`

## Description

A soldier is one who fights as part of an army. A soldier can be a conscripted or voluntarily-enlisted person, a non-commissioned officer, or an officer.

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
  - -3 Crime
  - +3 Stability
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
  - **Potential:**
    - The owner exists
    - **The owner:**
      - **For any owned leader where:**
        - Is Councilor: **yes**
        - Has trait **Esteemed Quartermaster**
  - +0.5 Naval Capacity
  - Mult: Value:Bellicose Naval Cap

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- Soldier Job Check Trigger: **yes**
- **Hidden Trigger:**
  - The owner exists
- **The owner:**
  - Does not have a drone authority

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 100
- **More likely (x10)** if
  - The planet exists
  - **The planet:**
    - The leader exists
    - **The leader:**
      - Leader Class: Commander
- **More likely (x1.4)** if Is Strong Species:
- **Less likely (x0.6)** if Is Weak Species:
- **Less likely (x0.1)** if
  - Is enslaved
  - **None of the following:**
    - **Has Slavery Type:**
      - Type: Battle Thralls
- **More likely (x5)** if
  - Is enslaved
  - **Has Slavery Type:**
    - Type: Battle Thralls
- **Less likely (x0.1)** if Can Take Servant Job:
- **Blocked** if
  - **The species:**
    - Can Be Soldier: **no**

## Provided by (32)

Buildings, districts and deposits whose modifiers add this job (`job_soldier_add`):

### Buildings (32)

- [The Great Link](https://www.stnewhorizons.org/ai/buildings/building_link_capital_2.md) (`building_link_capital_2`): +100 (planet modifier)
- [Mars Defense Perimeter](https://www.stnewhorizons.org/ai/buildings/building_mars_perimeter.md) (`building_mars_perimeter`): +100 (planet modifier)
- [Utopia Planitia Fleet Yards](https://www.stnewhorizons.org/ai/buildings/building_mars_utopia_planitia.md) (`building_mars_utopia_planitia`): +100 (planet modifier)
- [Local Garrison](https://www.stnewhorizons.org/ai/buildings/building_military_camp_1.md) (`building_military_camp_1`): +200 (triggered planet modifier, only while its condition is met)
- [Division Headquarters](https://www.stnewhorizons.org/ai/buildings/building_military_camp_2.md) (`building_military_camp_2`): +300 (triggered planet modifier, only while its condition is met)
- [Stronghold](https://www.stnewhorizons.org/ai/buildings/building_military_camp_3.md) (`building_military_camp_3`): +300 (triggered planet modifier, only while its condition is met)
- [Fortress](https://www.stnewhorizons.org/ai/buildings/building_military_camp_4.md) (`building_military_camp_4`): +300 (triggered planet modifier, only while its condition is met)
- [Military Complex](https://www.stnewhorizons.org/ai/buildings/building_military_capital_3.md) (`building_military_capital_3`): +600 (planet modifier)
- [Military Capital](https://www.stnewhorizons.org/ai/buildings/building_military_capital_4.md) (`building_military_capital_4`): +600 (planet modifier)
- [Military Hub](https://www.stnewhorizons.org/ai/buildings/building_military_capital_5.md) (`building_military_capital_5`): +600 (planet modifier)
- [Military Contractors](https://www.stnewhorizons.org/ai/buildings/building_military_contractors.md) (`building_military_contractors`): +300 (triggered planet modifier, only while its condition is met)
- [Confederate Command](https://www.stnewhorizons.org/ai/buildings/building_naval_HQ_1_breen.md) (`building_naval_HQ_1_breen`): +200 (planet modifier)
- [Central Command HQ](https://www.stnewhorizons.org/ai/buildings/building_naval_HQ_1_cardassian.md) (`building_naval_HQ_1_cardassian`): +100 (planet modifier)
- [Confederation Corp Command](https://www.stnewhorizons.org/ai/buildings/building_naval_HQ_1_confederacy.md) (`building_naval_HQ_1_confederacy`): +150 (planet modifier)
- [Order of the Bat'leth HQ](https://www.stnewhorizons.org/ai/buildings/building_naval_HQ_1_klingon.md) (`building_naval_HQ_1_klingon`): +100 (planet modifier)
- [Romulan Navy HQ](https://www.stnewhorizons.org/ai/buildings/building_naval_HQ_1_romulan.md) (`building_naval_HQ_1_romulan`): +100 (planet modifier)
- [Son'a Command](https://www.stnewhorizons.org/ai/buildings/building_naval_HQ_1_sona.md) (`building_naval_HQ_1_sona`): +100 (planet modifier)
- [Starfleet HQ](https://www.stnewhorizons.org/ai/buildings/building_naval_HQ_1_starfleet.md) (`building_naval_HQ_1_starfleet`): +100 (planet modifier)
- [Imperial Starfleet HQ](https://www.stnewhorizons.org/ai/buildings/building_naval_HQ_1_terran.md) (`building_naval_HQ_1_terran`): +150 (planet modifier)
- [Vulcan High Command](https://www.stnewhorizons.org/ai/buildings/building_naval_HQ_1_vulcan.md) (`building_naval_HQ_1_vulcan`): +100 (planet modifier)
- [Rura Penthe Penal HQ](https://www.stnewhorizons.org/ai/buildings/building_penal_capital_rure_2.md) (`building_penal_capital_rure_2`): +200 (planet modifier)
- [Rura Penthe Penal Complex](https://www.stnewhorizons.org/ai/buildings/building_penal_capital_rure_3.md) (`building_penal_capital_rure_3`): +300 (planet modifier)
- [Rura Penthe Penal Citadel](https://www.stnewhorizons.org/ai/buildings/building_penal_capital_rure_4.md) (`building_penal_capital_rure_4`): +2400 (planet modifier)
- [Overseer Administration](https://www.stnewhorizons.org/ai/buildings/building_penal_slave_colony_2.md) (`building_penal_slave_colony_2`): +400 (planet modifier)
- [Pirate Haven](https://www.stnewhorizons.org/ai/buildings/building_pirate_haven.md) (`building_pirate_haven`): +300 (triggered planet modifier, only while its condition is met)
- [Bunker Network](https://www.stnewhorizons.org/ai/buildings/building_planetary_shield_1.md) (`building_planetary_shield_1`): +100 (triggered planet modifier, only while its condition is met)
- [Military Training Centre](https://www.stnewhorizons.org/ai/buildings/building_training_centre_1.md) (`building_training_centre_1`): +100 (triggered planet modifier, only while its condition is met)
- [Zakdornian Training Centre](https://www.stnewhorizons.org/ai/buildings/building_training_centre_2.md) (`building_training_centre_2`): +100 (triggered planet modifier, only while its condition is met)
- [Hunter's Cabin](https://www.stnewhorizons.org/ai/buildings/building_wilderness_capital_2.md) (`building_wilderness_capital_2`): +100 (planet modifier)
- [City Ship Barracks](https://www.stnewhorizons.org/ai/buildings/space_building_military_camp_1_voth.md) (`space_building_military_camp_1_voth`): +600 (triggered planet modifier, only while its condition is met)
- [City Ship Deflector Array](https://www.stnewhorizons.org/ai/buildings/space_building_planetary_shield_1_voth.md) (`space_building_planetary_shield_1_voth`): +100 (triggered planet modifier, only while its condition is met)
- [Temporal Defense Authority](https://www.stnewhorizons.org/ai/buildings/temporal_defense_agency_1.md) (`temporal_defense_agency_1`): +100 (triggered planet modifier, only while its condition is met)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
