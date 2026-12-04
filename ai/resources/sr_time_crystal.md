# Time Crystal

- **Type:** Resource
- **ID:** `sr_time_crystal`
- **Listed in:** [Resources > Strategic](https://www.stnewhorizons.org/ai/resources/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=resources&select=sr_time_crystal](https://www.stnewhorizons.org/economy.html?tab=resources&select=sr_time_crystal)

## Info

- **Category:** STNH
- **Wiki group:** Strategic
- **Shown by default on the wiki:** Yes
- **Tradable:** No
- **Max Stockpile:** 10000
- **AI Weight:** 100
- **Deficit modifier:** Time Crystal Deficit (`sr_time_crystal_deficit`)
- **Deficit trade conversion multiplier:** -2.5
- **Icon:** `sr_time_crystal`
- **File:** `STH_standard_resources.txt`

## Description

Resource Category: Rare A time crystal is a rare mineral with a non-equilibrium matter state, inherently unstable with an unpredictable decay rate. Exploiting the crystals is required for certain temporal technologies. This deposit must be found in very rare ground deposits. Time Crystals are required to construct exotic temporal weapons, components and armies.

## Prerequisites

No technology required.

## Producers (7)

Entries whose output (`produces`) includes this resource, with the flat amount:

### Buildings (5)

- [Crystal Mine](https://www.stnewhorizons.org/ai/buildings/building_time_crystal_mine_1.md) (`building_time_crystal_mine_1`) +1
- [Boreth Monastery](https://www.stnewhorizons.org/ai/buildings/building_religious_capital_klingon_2.md) (`building_religious_capital_klingon_2`) +1
- [Boreth Great Monastery](https://www.stnewhorizons.org/ai/buildings/building_religious_capital_klingon_3.md) (`building_religious_capital_klingon_3`) +1
- [Boreth Sacred Citadel](https://www.stnewhorizons.org/ai/buildings/building_religious_capital_klingon_4.md) (`building_religious_capital_klingon_4`) +1
- [Time Crystal Artifact Station](https://www.stnewhorizons.org/ai/buildings/holding_time_crystal_mining_facility.md) (`holding_time_crystal_mining_facility`) +1

### Deposits (2)

- [Time Crystals](https://www.stnewhorizons.org/ai/deposits/d_sr_time_crystal_orbit_deposit.md) (`d_sr_time_crystal_orbit_deposit`) +1
- [Solum N'Kau Plains](https://www.stnewhorizons.org/ai/deposits/d_solum_time_crystal.md) (`d_solum_time_crystal`) +5

## Modifiers Affecting This Resource (5)

Boosts and penalties to output, upkeep or cost of this resource, and where they come from. Each line is a separate source with its own value; the lines are not one combined bonus:

- +1 Output from [Terran Combadge](https://www.stnewhorizons.org/ai/relics/r_terran_badge.md) (`r_terran_badge`) (`country_base_sr_time_crystal_produces_add`)
- +1 Output from [Klingon-Cardassian Alliance Symbol](https://www.stnewhorizons.org/ai/relics/r_kcabadge.md) (`r_kcabadge`) (`country_base_sr_time_crystal_produces_add`)
- +1 Output from [Time Crystal Device](https://www.stnewhorizons.org/ai/relics/r_time_crystal_bracelet.md) (`r_time_crystal_bracelet`) (`country_base_sr_time_crystal_produces_add`)
- +10% Output from [Artifice District](https://www.stnewhorizons.org/ai/districts/district_mining_spec_retreat_artificie.md) (`district_mining_spec_retreat_artificie`) (`planet_jobs_sr_time_crystal_produces_mult`)
- +5% Output from [Time Crystal Artifact Station](https://www.stnewhorizons.org/ai/buildings/holding_time_crystal_mining_facility.md) (`holding_time_crystal_mining_facility`) (`country_sr_time_crystal_produces_mult`)

---

[Resources index](https://www.stnewhorizons.org/ai/resources/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
