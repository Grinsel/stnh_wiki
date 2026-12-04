# Trained Officers

- **Type:** Resource
- **ID:** `sr_crew`
- **Listed in:** [Resources > Strategic](index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=resources&select=sr_crew](https://www.stnewhorizons.org/economy.html?tab=resources&select=sr_crew)

## Info

- **Category:** STNH
- **Wiki group:** Strategic
- **Shown by default on the wiki:** Yes
- **Tradable:** No
- **Max Stockpile:** 25000
- **AI Weight:** 5
- **AI wants base:** 500
- **Deficit modifier:** Trained Officers Deficit (`sr_crew_deficit`)
- **Deficit trade conversion multiplier:** -0.25
- **Icon:** `sr_crew`
- **File:** `STH_standard_resources.txt`

## Description

Trained crew are equipped to operate starships and their systems. Trained Officers can be trained in Academies and Naval Headquarters.

## Prerequisites

No technology required.

## Producers (19)

Entries whose output (`produces`) includes this resource, with the flat amount:

### Buildings (4)

- [Central Unimatrix Uplink](../buildings/building_naval_HQ_1_borg.md) (`building_naval_HQ_1_borg`) +30
- [Slave Bazaar](../buildings/building_slave_bazaar.md) (`building_slave_bazaar`) +25
- [Starfleet Academy Campus](../buildings/holding_satellite_campus_fed.md) (`holding_satellite_campus_fed`) +5
- [Assimilation Facility](../buildings/building_borg_assimilation_1.md) (`building_borg_assimilation_1`) +5

### Jobs (7)

- [Drone Assembler](../jobs/assembly_crew_drone_borg.md) (`assembly_crew_drone_borg`) +10
- [ECH](../jobs/holo_commodore.md) (`holo_commodore`) +4
- [Overseer](../jobs/alien_overseer.md) (`alien_overseer`) +1
- [Admiral](../jobs/admiral.md) (`admiral`) +10
- [APU Assembler](../jobs/assembly_crew_drone.md) (`assembly_crew_drone`) +5
- [Honoured First](../jobs/honored_first.md) (`honored_first`) +12
- [Commodore](../jobs/commodore.md) (`commodore`) +4

### Deposits (8)

- [Phi'lasasam Naval Academy](../deposits/d_rom_naval_academy.md) (`d_rom_naval_academy`) +2
- [Citadel Var'Theldun](../deposits/d_romulus_tal_shiar.md) (`d_romulus_tal_shiar`) +5
- [Imperial Klingon Star Academy](../deposits/d_qonos_naval_academy.md) (`d_qonos_naval_academy`) +2
- [Idrin's Refuge](../deposits/d_idrin_refuge.md) (`d_idrin_refuge`) +2
- [Residential District](../deposits/d_voth_city_residential.md) (`d_voth_city_residential`) +20
- [Prime Unimatrix](../deposits/d_unimatrix_node.md) (`d_unimatrix_node`) +10
- [Starfleet Academy](../deposits/d_starfleet_academy.md) (`d_starfleet_academy`) +10
- [Undine Mustering Den](../deposits/d_bio_hive_mustering.md) (`d_bio_hive_mustering`) +2

## Consumers (7)

Entries whose upkeep includes this resource, with the flat amount:

### Buildings (1)

- [Fighter Hangar](../buildings/building_fighter_hangar_1.md) (`building_fighter_hangar_1`) -5

### Jobs (4)

- [Torturer](../jobs/slave_terran.md) (`slave_terran`) -2
- [Labour Camp Warden](../jobs/slave_camp.md) (`slave_camp`) -2
- [Slave Auctioneer](../jobs/slave_vidiian.md) (`slave_vidiian`) -2
- [Slave Auctioneer](../jobs/slave_orion.md) (`slave_orion`) -2

### Megastructures (2)

- [The Great Houses of the Klingon Empire](../megastructures/STH_kdf_great_house.md) (`STH_kdf_great_house`) -2
- [Major Shipyard](../megastructures/STH_mega_shipyard.md) (`STH_mega_shipyard`) -2

## Modifiers Affecting This Resource (25)

Boosts and penalties to output, upkeep or cost of this resource, and where they come from. Each line is a separate source with its own value; the lines are not one combined bonus:

- +100 Output from [Advanced Start](../civics/civic_advanced_start_empire.md) (`civic_advanced_start_empire`) (`country_base_sr_crew_produces_add`)
- +100 Output from [Sleeping Giants](../civics/civic_sleeping_giant.md) (`civic_sleeping_giant`) (`country_base_sr_crew_produces_add`)
- +100 Output from [Awoken Giant](../civics/civic_awakened_giant.md) (`civic_awakened_giant`) (`country_base_sr_crew_produces_add`)
- +5 Output from [Habitat Dweller](../civics/civic_habitat_empire.md) (`civic_habitat_empire`) (`country_base_sr_crew_produces_add`)
- +50% Output from [Nomadic Culture](../civics/civic_nomadic.md) (`civic_nomadic`) (`planet_jobs_sr_crew_produces_mult`)
- +45% Output from [Recovery Protocols](../edicts/edict_recovery_protocols_borg.md) (`edict_recovery_protocols_borg`) (`country_sr_crew_produces_mult`)
- +30% Output from [Recovery Protocols](../edicts/edict_recovery_protocols_borg_2.md) (`edict_recovery_protocols_borg_2`) (`country_sr_crew_produces_mult`)
- +25% Output from [Fleet Conscription](../edicts/edict_conscription_campaign.md) (`edict_conscription_campaign`) (`country_sr_crew_produces_mult`)
- +25% Output from [Officer Recruitment Drive](../edicts/edict_officer_subsidies.md) (`edict_officer_subsidies`) (`planet_jobs_sr_crew_produces_mult`)
- +25% Output from [Officer Production Algorithm](../edicts/edict_officer_subsidies_machine.md) (`edict_officer_subsidies_machine`) (`planet_jobs_sr_crew_produces_mult`)
- +25% Output from [Drone Maturation Protocol](../edicts/edict_officer_subsidies_borg.md) (`edict_officer_subsidies_borg`) (`planet_jobs_sr_crew_produces_mult`)
- +25% Output from [Vanguard Spawning](../edicts/edict_officer_subsidies_undine.md) (`edict_officer_subsidies_undine`) (`planet_jobs_sr_crew_produces_mult`)
- +20% Output from [Production Targets](../edicts/edict_production_targets.md) (`edict_production_targets`) (`country_sr_crew_produces_mult`)
- +20% Output from [Mineral Processing Optimisation](../edicts/edict_production_targets_machine.md) (`edict_production_targets_machine`) (`country_sr_crew_produces_mult`)
- +20% Output from [Mineral Processing Optimisation](../edicts/edict_production_targets_borg.md) (`edict_production_targets_borg`) (`country_sr_crew_produces_mult`)
- +20% Output from [Enigmatic Isolationists](../civics/civic_enigmatic_isolationists.md) (`civic_enigmatic_isolationists`) (`country_sr_crew_produces_mult`)
- +15% Output from [Recruitment District](../districts/district_farming_spec_fortress_crew.md) (`district_farming_spec_fortress_crew`) (`planet_jobs_sr_crew_produces_mult`)
- +15% Output from [Training Ground](../districts/district_spec_hunting_hunters.md) (`district_spec_hunting_hunters`) (`planet_jobs_sr_crew_produces_mult`)
- +10% Output from [Knowledge is Life](../traditions/tr_the_link_5.md) (`tr_the_link_5`) (`planet_pops_sr_crew_produces_mult`)
- +10% Output from [The will of the Dominion](../traditions/tr_dominion_2_3.md) (`tr_dominion_2_3`) (`rivalries_sr_crew_produces_mult`)
- +5% Output from [Bio Cultivation Zone](../districts/district_farming_undine.md) (`district_farming_undine`) (`planet_jobs_sr_crew_produces_mult`)
- +5% Output from [Education District](../districts/district_research.md) (`district_research`) (`planet_jobs_sr_crew_produces_mult`)
- +5% Output from [Through the Looking Glass](../traditions/tr_terran_1.md) (`tr_terran_1`) (`planet_pops_sr_crew_produces_mult`)
- +5% Output from [Colonisation Fever](../traditions/tr_expansion_colonization_fever.md) (`tr_expansion_colonization_fever`) (`planet_pops_sr_crew_produces_mult`)
- +1% Output from [Meditations on a Crimson Shadow](../relics/r_meditations_on_a_crimson_shadow.md) (`r_meditations_on_a_crimson_shadow`) (`country_sr_crew_produces_mult`)

---

[Resources index](index.md) | [All areas](../index.md)
