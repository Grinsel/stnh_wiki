# Deuterium

- **Type:** Resource
- **ID:** `sr_deuterium`
- **Listed in:** [Resources > Strategic](index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=resources&select=sr_deuterium](https://www.stnewhorizons.org/economy.html?tab=resources&select=sr_deuterium)

## Info

- **Category:** STNH
- **Wiki group:** Strategic
- **Shown by default on the wiki:** Yes
- **Tradable:** Yes
- **Market Price:** 100
- **Market Supply:** 25
- **Max Stockpile:** 20000
- **AI Weight:** 1.5
- **Deficit modifier:** Deuterium Deficit (`sr_deuterium_deficit`)
- **Deficit trade conversion multiplier:** -0.25
- **Icon:** `sr_deuterium`
- **File:** `STH_standard_resources.txt`

## Description

Resource Category: Common Deuterium is often used as fuel in matter-antimatter reactions aboard starships. This deposit must be collected by an orbital mining station, manufactured by Neutron Enrichers, or imported via Starport. Deuterium is used to construct and maintain industrial and commercial districts. All common materials are used in the development and upkeep of your civilian economy.

## Prerequisites

No technology required.

## Producers (20)

Entries whose output (`produces`) includes this resource, with the flat amount:

### Buildings (3)

- [Deuterium Collector](../buildings/building_collector_heavy_water_1.md) (`building_collector_heavy_water_1`) +20
- [Neutron Enricher](../buildings/building_enricher_1.md) (`building_enricher_1`) +3
- [Hydrolytic Neutron Enricher](../buildings/building_borg_neutron_enricher.md) (`building_borg_neutron_enricher`) +3

### Deposits (2)

- [Rich Mining Deposits](../deposits/d_janus_vi_4.md) (`d_janus_vi_4`) +20
- [Deuterium Pockets](../deposits/d_sr_deuterium_deposit.md) (`d_sr_deuterium_deposit`) +15

### Megastructures (15)

- [Particle Fountain](../megastructures/fountain_build_complete.md) (`fountain_build_complete`) +10
- [Starfleet Surplus Depot](../megastructures/STH_federation_recycle_01.md) (`STH_federation_recycle_01`) +2
- [Starfleet Fleet Surplus Yard](../megastructures/STH_federation_recycle_02.md) (`STH_federation_recycle_02`) +4
- [Imperial Reclaimation Plant](../megastructures/STH_romulan_recycle_01.md) (`STH_romulan_recycle_01`) +2
- [Imperial Reclaimation Facility](../megastructures/STH_romulan_recycle_02.md) (`STH_romulan_recycle_02`) +4
- [KDF Salvage Depot](../megastructures/STH_klingon_recycle_01.md) (`STH_klingon_recycle_01`) +2
- [KDF Salvage Facility](../megastructures/STH_klingon_recycle_02.md) (`STH_klingon_recycle_02`) +4
- [Dominion Starship Reprocessing Depot](../megastructures/STH_dominion_recycle_01.md) (`STH_dominion_recycle_01`) +2
- [Dominion Starship Reprocessing Facility](../megastructures/STH_dominion_recycle_02.md) (`STH_dominion_recycle_02`) +4
- [Starship Processing & Distribution Depot](../megastructures/STH_cardassian_recycle_01.md) (`STH_cardassian_recycle_01`) +2
- [Starship Processing & Distribution Centre](../megastructures/STH_cardassian_recycle_02.md) (`STH_cardassian_recycle_02`) +4
- [Starship Recycling Depot](../megastructures/STH_generic_recycle_01.md) (`STH_generic_recycle_01`) +2
- [Starship Recycling Facility](../megastructures/STH_generic_recycle_02.md) (`STH_generic_recycle_02`) +4
- [Automated Nano Recompilation Matrix](../megastructures/STH_borg_recycle_01.md) (`STH_borg_recycle_01`) +2
- [Automated Nano Recompilation Complex](../megastructures/STH_borg_recycle_02.md) (`STH_borg_recycle_02`) +4

## Consumers (20)

Entries whose upkeep includes this resource, with the flat amount:

### Buildings (8)

- [Ministry of Energy](../buildings/holding_energy_requisitorium.md) (`holding_energy_requisitorium`) -1
- [Power Hub](../buildings/building_power_plant_2.md) (`building_power_plant_2`) -1
- [Planetary Power Grid](../buildings/building_power_plant_3.md) (`building_power_plant_3`) -2
- [Central Energy Complex](../buildings/building_power_plant_4.md) (`building_power_plant_4`) -3
- [Active Planetary Defense System](../buildings/building_planetary_shield_2.md) (`building_planetary_shield_2`) -2
- [Planetary Shield Generator](../buildings/building_planetary_shield_3.md) (`building_planetary_shield_3`) -3
- [Aldea Planetary Cloak](../buildings/building_planetary_shield_4.md) (`building_planetary_shield_4`) -4
- [Labour Camps](../buildings/holding_labour_camps.md) (`holding_labour_camps`) -1

### Districts (8)

- [Industrial District](../districts/district_mining.md) (`district_mining`) -1
- [Underground Cavern](../districts/district_mining_underground.md) (`district_mining_underground`) -1
- [Crystal Processing District](../districts/district_mining_lava.md) (`district_mining_lava`) -1
- [Heavy Industrial District](../districts/district_mining_cardassian.md) (`district_mining_cardassian`) -1
- [Production Node](../districts/district_mining_uncapped.md) (`district_mining_uncapped`) -1
- [Military Industries District](../districts/district_farming_spec_forge_alloy.md) (`district_farming_spec_forge_alloy`) -2
- [Mining District](../districts/district_spec_just_mining.md) (`district_spec_just_mining`) -1
- [Civilian Industries District](../districts/district_research_spec_forge_consumer.md) (`district_research_spec_forge_consumer`) -2

### Edicts (4)

- [Energy Gathering Protocol Optimisation](../edicts/edict_capacity_overload_machine.md) (`edict_capacity_overload_machine`) -30
- [Energy Gathering Protocol Optimisation](../edicts/edict_capacity_overload_borg.md) (`edict_capacity_overload_borg`) -30
- [Recovery Protocols](../edicts/edict_recovery_protocols_borg.md) (`edict_recovery_protocols_borg`) -30
- [Recovery Protocols](../edicts/edict_recovery_protocols_borg_2.md) (`edict_recovery_protocols_borg_2`) -30

## Modifiers Affecting This Resource (5)

Boosts and penalties to output, upkeep or cost of this resource, and where they come from. Each line is a separate source with its own value; the lines are not one combined bonus:

- +100 Output from [Advanced Start](../civics/civic_advanced_start_empire.md) (`civic_advanced_start_empire`) (`country_base_sr_deuterium_produces_add`)
- +100 Output from [Sleeping Giants](../civics/civic_sleeping_giant.md) (`civic_sleeping_giant`) (`country_base_sr_deuterium_produces_add`)
- +100 Output from [Awoken Giant](../civics/civic_awakened_giant.md) (`civic_awakened_giant`) (`country_base_sr_deuterium_produces_add`)
- +5 Output from [Habitat Dweller](../civics/civic_habitat_empire.md) (`civic_habitat_empire`) (`country_base_sr_deuterium_produces_add`)
- +0.25 Upkeep from [Capacity Overload](../edicts/edict_capacity_overload.md) (`edict_capacity_overload`) (`planet_technician_sr_deuterium_upkeep_add`)

---

[Resources index](index.md) | [All areas](../index.md)
