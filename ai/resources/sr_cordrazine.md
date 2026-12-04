# Cordrazine

- **Type:** Resource
- **ID:** `sr_cordrazine`
- **Listed in:** [Resources > Strategic](index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=resources&select=sr_cordrazine](https://www.stnewhorizons.org/economy.html?tab=resources&select=sr_cordrazine)

## Info

- **Category:** STNH
- **Wiki group:** Strategic
- **Shown by default on the wiki:** Yes
- **Tradable:** Yes
- **Market Price:** 200
- **Market Supply:** 10
- **Max Stockpile:** 10000
- **AI Weight:** 1.5
- **Deficit modifier:** Cordrazine Deficit (`sr_cordrazine_deficit`)
- **Deficit trade conversion multiplier:** -1
- **Icon:** `sr_cordrazine`
- **File:** `STH_standard_resources.txt`

## Description

Resource Category: Common Cordrazine is a powerful stimulant used to revive patients in an emergency. Overdoses cause hallucinations, madness and death. This deposit must be produced from medicinal ground deposits or imported via Starport. Cordrazine is used to construct and maintain advanced hospital structures. All common materials are used in the development and upkeep of your civilian economy.

## Prerequisites

No technology required.

## Producers (4)

Entries whose output (`produces`) includes this resource, with the flat amount:

### Buildings (3)

- [Pharmaceutical Factory](../buildings/building_pharma_factory_1.md) (`building_pharma_factory_1`) +5
- [Genetics Laboratory](../buildings/building_gene_clinic.md) (`building_gene_clinic`) +1
- [Member Medical Outpost](../buildings/holding_cordrazine_mining_facility.md) (`holding_cordrazine_mining_facility`) +10

### Deposits (1)

- [Felicium](../deposits/d_delos_felicium.md) (`d_delos_felicium`) +3

## Consumers (16)

Entries whose upkeep includes this resource, with the flat amount:

### Buildings (15)

- [Hospital Complex](../buildings/building_frontier_clinic_2.md) (`building_frontier_clinic_2`) -2
- [Psycho-Neural Medical Complex](../buildings/building_frontier_clinic_3.md) (`building_frontier_clinic_3`) -3
- [Long-Term Medical Holographic Programme](../buildings/building_frontier_clinic_4.md) (`building_frontier_clinic_4`) -5
- [Starfleet Advanced Medical Unit](../buildings/building_frontier_clinic_2_earth.md) (`building_frontier_clinic_2_earth`) -2
- [Starfleet Cybernetic & Organics Centre](../buildings/building_frontier_clinic_3_earth.md) (`building_frontier_clinic_3_earth`) -3
- [Starfleet Universal Health Directorate](../buildings/building_frontier_clinic_4_earth.md) (`building_frontier_clinic_4_earth`) -5
- [Vogt Health Centre](../buildings/building_frontier_clinic_2_acamar.md) (`building_frontier_clinic_2_acamar`) -2
- [Vogt Institute of Health](../buildings/building_frontier_clinic_3_acamar.md) (`building_frontier_clinic_3_acamar`) -3
- [Vogt Bio-Genetics Centre](../buildings/building_frontier_clinic_4_acamar.md) (`building_frontier_clinic_4_acamar`) -5
- [Ilvian Healthcare Hub](../buildings/building_frontier_clinic_2_bajor.md) (`building_frontier_clinic_2_bajor`) -2
- [Ilvian Bio-Molecular Research Centre](../buildings/building_frontier_clinic_3_bajor.md) (`building_frontier_clinic_3_bajor`) -3
- [Ilvian Transcendent Healing Complex](../buildings/building_frontier_clinic_4_bajor.md) (`building_frontier_clinic_4_bajor`) -5
- [Vulcan Advanced Healing Centre](../buildings/building_frontier_clinic_2_vulcan.md) (`building_frontier_clinic_2_vulcan`) -2
- [Vulcan Inter-Species Medical Academy](../buildings/building_frontier_clinic_3_vulcan.md) (`building_frontier_clinic_3_vulcan`) -3
- [Vulcan Bio-Harmonics Centre](../buildings/building_frontier_clinic_4_vulcan.md) (`building_frontier_clinic_4_vulcan`) -5

### Edicts (1)

- [Healthcare Reforms](../edicts/edict_healthcare_campaign.md) (`edict_healthcare_campaign`) -10

## Modifiers Affecting This Resource (1)

Boosts and penalties to output, upkeep or cost of this resource, and where they come from. Each line is a separate source with its own value; the lines are not one combined bonus:

- +5% Output from [Member Medical Outpost](../buildings/holding_cordrazine_mining_facility.md) (`holding_cordrazine_mining_facility`) (`country_sr_cordrazine_produces_mult`)

---

[Resources index](index.md) | [All areas](../index.md)
