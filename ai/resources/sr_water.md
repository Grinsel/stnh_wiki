# Water-Ice

- **Type:** Resource
- **ID:** `sr_water`
- **Listed in:** [Resources > Strategic](index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=resources&select=sr_water](https://www.stnewhorizons.org/economy.html?tab=resources&select=sr_water)

## Info

- **Category:** STNH
- **Wiki group:** Strategic
- **Shown by default on the wiki:** Yes
- **Tradable:** No
- **Max Stockpile:** 10000
- **AI Weight:** 1.5
- **Deficit modifier:** Water-Ice Deficit (`sr_water_deficit`)
- **Deficit trade conversion multiplier:** -0.25
- **Icon:** `sr_water`
- **File:** `STH_standard_resources.txt`

## Description

Resource Category: Common Frozen into a solid state, water-ice is often found on arctic worlds. This deposit must be mined from rare deposits on the surface of a world, from orbital deposits on icy planets, manufactured by Industrial Water Extractors or imported via Starport. Water is used to construct and maintain hydroponic farms and city districts. All common materials are used in the development and upkeep of your civilian economy.

## Prerequisites

No technology required.

## Producers (8)

Entries whose output (`produces`) includes this resource, with the flat amount:

### Buildings (4)

- [Water-Ice Collector](../buildings/building_collector_water_1.md) (`building_collector_water_1`) +20
- [Advanced Water Purifier](../buildings/building_generator_water_1.md) (`building_generator_water_1`) +3
- [Industrial Water Extractor](../buildings/space_building_generator_water_1.md) (`space_building_generator_water_1`) +4
- [Water Distribution Centre](../buildings/holding_heavy_water_facility.md) (`holding_heavy_water_facility`) +20

### Deposits (4)

- [Trapped Ice](../deposits/d_sr_water_deposit.md) (`d_sr_water_deposit`) +20
- [Ice Freighters](../deposits/d_helix_ice.md) (`d_helix_ice`) +10
- [Onboard Industrial Replicator](../deposits/d_voth_city_replicator.md) (`d_voth_city_replicator`) +10
- [Gorek](../deposits/d_gorek_city.md) (`d_gorek_city`) +5

## Consumers (14)

Entries whose upkeep includes this resource, with the flat amount:

### Buildings (11)

- [Eco Dome](../buildings/space_building_hydroponics_farm_2.md) (`space_building_hydroponics_farm_2`) -2
- [Protein Growth Facilities](../buildings/space_building_hydroponics_farm_3.md) (`space_building_hydroponics_farm_3`) -3
- [Biomass Farm](../buildings/space_building_hydroponics_farm_4.md) (`space_building_hydroponics_farm_4`) -4
- [Hydrolytic Neutron Enricher](../buildings/building_borg_neutron_enricher.md) (`building_borg_neutron_enricher`) -12
- [Life-Support Dome](../buildings/building_dome_1.md) (`building_dome_1`) -2
- [Bioform Farm I](../buildings/undine_building_hydroponics_farm_1.md) (`undine_building_hydroponics_farm_1`) -1
- [Bioform Farm II](../buildings/undine_building_hydroponics_farm_2.md) (`undine_building_hydroponics_farm_2`) -2
- [Bioform Farm III](../buildings/undine_building_hydroponics_farm_3.md) (`undine_building_hydroponics_farm_3`) -3
- [Bioform Farm IV](../buildings/undine_building_hydroponics_farm_4.md) (`undine_building_hydroponics_farm_4`) -4
- [Worthy Prey Reserve](../buildings/building_hirogen_worthy_prey_reserve.md) (`building_hirogen_worthy_prey_reserve`) -5
- [Curator Collection](../buildings/building_hurq_curator_collection.md) (`building_hurq_curator_collection`) -5

### Districts (2)

- [Agricultural District](../districts/district_farming.md) (`district_farming`) -1
- [Hunting Ground](../districts/district_farming_hunting.md) (`district_farming_hunting`) -1

### Edicts (1)

- [Farming Subsidies](../edicts/edict_farming_subsidies_nomad.md) (`edict_farming_subsidies_nomad`) -10

---

[Resources index](index.md) | [All areas](../index.md)
