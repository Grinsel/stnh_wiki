# Trained Officers

- **Type:** Resource
- **ID:** `sr_crew`
- **Listed in:** [Resources > Strategic](https://www.stnewhorizons.org/ai/resources/index.md)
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

- [Central Unimatrix Uplink](https://www.stnewhorizons.org/ai/buildings/building_naval_HQ_1_borg.md) (`building_naval_HQ_1_borg`) +30
- [Slave Bazaar](https://www.stnewhorizons.org/ai/buildings/building_slave_bazaar.md) (`building_slave_bazaar`) +25
- [Starfleet Academy Campus](https://www.stnewhorizons.org/ai/buildings/holding_satellite_campus_fed.md) (`holding_satellite_campus_fed`) +5
- [Assimilation Facility](https://www.stnewhorizons.org/ai/buildings/building_borg_assimilation_1.md) (`building_borg_assimilation_1`) +5

### Jobs (7)

- [Drone Assembler](https://www.stnewhorizons.org/ai/jobs/assembly_crew_drone_borg.md) (`assembly_crew_drone_borg`) +10
- [ECH](https://www.stnewhorizons.org/ai/jobs/holo_commodore.md) (`holo_commodore`) +4
- [Overseer](https://www.stnewhorizons.org/ai/jobs/alien_overseer.md) (`alien_overseer`) +1
- [Admiral](https://www.stnewhorizons.org/ai/jobs/admiral.md) (`admiral`) +10
- [APU Assembler](https://www.stnewhorizons.org/ai/jobs/assembly_crew_drone.md) (`assembly_crew_drone`) +5
- [Honoured First](https://www.stnewhorizons.org/ai/jobs/honored_first.md) (`honored_first`) +12
- [Commodore](https://www.stnewhorizons.org/ai/jobs/commodore.md) (`commodore`) +4

### Deposits (8)

- [Phi'lasasam Naval Academy](https://www.stnewhorizons.org/ai/deposits/d_rom_naval_academy.md) (`d_rom_naval_academy`) +2
- [Citadel Var'Theldun](https://www.stnewhorizons.org/ai/deposits/d_romulus_tal_shiar.md) (`d_romulus_tal_shiar`) +5
- [Imperial Klingon Star Academy](https://www.stnewhorizons.org/ai/deposits/d_qonos_naval_academy.md) (`d_qonos_naval_academy`) +2
- [Idrin's Refuge](https://www.stnewhorizons.org/ai/deposits/d_idrin_refuge.md) (`d_idrin_refuge`) +2
- [Residential District](https://www.stnewhorizons.org/ai/deposits/d_voth_city_residential.md) (`d_voth_city_residential`) +20
- [Prime Unimatrix](https://www.stnewhorizons.org/ai/deposits/d_unimatrix_node.md) (`d_unimatrix_node`) +10
- [Starfleet Academy](https://www.stnewhorizons.org/ai/deposits/d_starfleet_academy.md) (`d_starfleet_academy`) +10
- [Undine Mustering Den](https://www.stnewhorizons.org/ai/deposits/d_bio_hive_mustering.md) (`d_bio_hive_mustering`) +2

## Consumers (7)

Entries whose upkeep includes this resource, with the flat amount:

### Buildings (1)

- [Fighter Hangar](https://www.stnewhorizons.org/ai/buildings/building_fighter_hangar_1.md) (`building_fighter_hangar_1`) -5

### Jobs (4)

- [Torturer](https://www.stnewhorizons.org/ai/jobs/slave_terran.md) (`slave_terran`) -2
- [Labour Camp Warden](https://www.stnewhorizons.org/ai/jobs/slave_camp.md) (`slave_camp`) -2
- [Slave Auctioneer](https://www.stnewhorizons.org/ai/jobs/slave_vidiian.md) (`slave_vidiian`) -2
- [Slave Auctioneer](https://www.stnewhorizons.org/ai/jobs/slave_orion.md) (`slave_orion`) -2

### Megastructures (2)

- [The Great Houses of the Klingon Empire](https://www.stnewhorizons.org/ai/megastructures/STH_kdf_great_house.md) (`STH_kdf_great_house`) -2
- [Major Shipyard](https://www.stnewhorizons.org/ai/megastructures/STH_mega_shipyard.md) (`STH_mega_shipyard`) -2

## Modifiers Affecting This Resource (25)

Boosts and penalties to output, upkeep or cost of this resource, and where they come from. Each line is a separate source with its own value; the lines are not one combined bonus:

- +100 Output from [Advanced Start](https://www.stnewhorizons.org/ai/civics/civic_advanced_start_empire.md) (`civic_advanced_start_empire`) (`country_base_sr_crew_produces_add`)
- +100 Output from [Sleeping Giants](https://www.stnewhorizons.org/ai/civics/civic_sleeping_giant.md) (`civic_sleeping_giant`) (`country_base_sr_crew_produces_add`)
- +100 Output from [Awoken Giant](https://www.stnewhorizons.org/ai/civics/civic_awakened_giant.md) (`civic_awakened_giant`) (`country_base_sr_crew_produces_add`)
- +5 Output from [Habitat Dweller](https://www.stnewhorizons.org/ai/civics/civic_habitat_empire.md) (`civic_habitat_empire`) (`country_base_sr_crew_produces_add`)
- +50% Output from [Nomadic Culture](https://www.stnewhorizons.org/ai/civics/civic_nomadic.md) (`civic_nomadic`) (`planet_jobs_sr_crew_produces_mult`)
- +45% Output from [Recovery Protocols](https://www.stnewhorizons.org/ai/edicts/edict_recovery_protocols_borg.md) (`edict_recovery_protocols_borg`) (`country_sr_crew_produces_mult`)
- +30% Output from [Recovery Protocols](https://www.stnewhorizons.org/ai/edicts/edict_recovery_protocols_borg_2.md) (`edict_recovery_protocols_borg_2`) (`country_sr_crew_produces_mult`)
- +25% Output from [Fleet Conscription](https://www.stnewhorizons.org/ai/edicts/edict_conscription_campaign.md) (`edict_conscription_campaign`) (`country_sr_crew_produces_mult`)
- +25% Output from [Officer Recruitment Drive](https://www.stnewhorizons.org/ai/edicts/edict_officer_subsidies.md) (`edict_officer_subsidies`) (`planet_jobs_sr_crew_produces_mult`)
- +25% Output from [Officer Production Algorithm](https://www.stnewhorizons.org/ai/edicts/edict_officer_subsidies_machine.md) (`edict_officer_subsidies_machine`) (`planet_jobs_sr_crew_produces_mult`)
- +25% Output from [Drone Maturation Protocol](https://www.stnewhorizons.org/ai/edicts/edict_officer_subsidies_borg.md) (`edict_officer_subsidies_borg`) (`planet_jobs_sr_crew_produces_mult`)
- +25% Output from [Vanguard Spawning](https://www.stnewhorizons.org/ai/edicts/edict_officer_subsidies_undine.md) (`edict_officer_subsidies_undine`) (`planet_jobs_sr_crew_produces_mult`)
- +20% Output from [Production Targets](https://www.stnewhorizons.org/ai/edicts/edict_production_targets.md) (`edict_production_targets`) (`country_sr_crew_produces_mult`)
- +20% Output from [Mineral Processing Optimisation](https://www.stnewhorizons.org/ai/edicts/edict_production_targets_machine.md) (`edict_production_targets_machine`) (`country_sr_crew_produces_mult`)
- +20% Output from [Mineral Processing Optimisation](https://www.stnewhorizons.org/ai/edicts/edict_production_targets_borg.md) (`edict_production_targets_borg`) (`country_sr_crew_produces_mult`)
- +20% Output from [Enigmatic Isolationists](https://www.stnewhorizons.org/ai/civics/civic_enigmatic_isolationists.md) (`civic_enigmatic_isolationists`) (`country_sr_crew_produces_mult`)
- +15% Output from [Recruitment District](https://www.stnewhorizons.org/ai/districts/district_farming_spec_fortress_crew.md) (`district_farming_spec_fortress_crew`) (`planet_jobs_sr_crew_produces_mult`)
- +15% Output from [Training Ground](https://www.stnewhorizons.org/ai/districts/district_spec_hunting_hunters.md) (`district_spec_hunting_hunters`) (`planet_jobs_sr_crew_produces_mult`)
- +10% Output from [Knowledge is Life](https://www.stnewhorizons.org/ai/traditions/tr_the_link_5.md) (`tr_the_link_5`) (`planet_pops_sr_crew_produces_mult`)
- +10% Output from [The will of the Dominion](https://www.stnewhorizons.org/ai/traditions/tr_dominion_2_3.md) (`tr_dominion_2_3`) (`rivalries_sr_crew_produces_mult`)
- +5% Output from [Bio Cultivation Zone](https://www.stnewhorizons.org/ai/districts/district_farming_undine.md) (`district_farming_undine`) (`planet_jobs_sr_crew_produces_mult`)
- +5% Output from [Education District](https://www.stnewhorizons.org/ai/districts/district_research.md) (`district_research`) (`planet_jobs_sr_crew_produces_mult`)
- +5% Output from [Through the Looking Glass](https://www.stnewhorizons.org/ai/traditions/tr_terran_1.md) (`tr_terran_1`) (`planet_pops_sr_crew_produces_mult`)
- +5% Output from [Colonisation Fever](https://www.stnewhorizons.org/ai/traditions/tr_expansion_colonization_fever.md) (`tr_expansion_colonization_fever`) (`planet_pops_sr_crew_produces_mult`)
- +1% Output from [Meditations on a Crimson Shadow](https://www.stnewhorizons.org/ai/relics/r_meditations_on_a_crimson_shadow.md) (`r_meditations_on_a_crimson_shadow`) (`country_sr_crew_produces_mult`)

---

[Resources index](https://www.stnewhorizons.org/ai/resources/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
