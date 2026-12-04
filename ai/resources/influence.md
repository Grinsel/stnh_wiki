# Influence

- **Type:** Resource
- **ID:** `influence`
- **Listed in:** [Resources > Economic](https://www.stnewhorizons.org/ai/resources/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=resources&select=influence](https://www.stnewhorizons.org/economy.html?tab=resources&select=influence)

## Info

- **Category:** STNH
- **Wiki group:** Economic
- **Shown by default on the wiki:** Yes
- **Tradable:** No
- **Max Stockpile:** 5000
- **AI Weight:** 1
- **Deficit modifier:** Influence Shortage (`influence_deficit`)
- **Data category:** `other`
- **Icon:** `influence`
- **File:** `00_strategic_resources.txt`

## Description

\[GetConceptInfluence\] Click Influence to open the Databank Click in the menu to open Claims View

## Prerequisites

No technology required.

## Producers (5)

Entries whose output (`produces`) includes this resource, with the flat amount:

### Buildings (1)

- [Tribute to Humankind](https://www.stnewhorizons.org/ai/buildings/building_tribute_humanity.md) (`building_tribute_humanity`) +2

### Jobs (1)

- [Gorn Infant](https://www.stnewhorizons.org/ai/jobs/gorn_infant.md) (`gorn_infant`) +1

### Deposits (1)

- [Citadel Var'Theldun](https://www.stnewhorizons.org/ai/deposits/d_romulus_tal_shiar.md) (`d_romulus_tal_shiar`) +5

### Megastructures (1)

- [Watchtower-Class Station](https://www.stnewhorizons.org/ai/megastructures/STH_watchtower_station.md) (`STH_watchtower_station`) +3

### Relics (1)

- [colAndor Scrolls](https://www.stnewhorizons.org/ai/relics/r_colAndor_scrolls.md) (`r_colAndor_scrolls`) +5

## Consumers (2)

Entries whose upkeep includes this resource, with the flat amount:

### Megastructures (2)

- [Daystrom Foundation](https://www.stnewhorizons.org/ai/megastructures/daystrom_build_stage.md) (`daystrom_build_stage`) -2
- [Daystrom Station](https://www.stnewhorizons.org/ai/megastructures/daystrom_build_complete.md) (`daystrom_build_complete`) -5

## Modifiers Affecting This Resource (33)

Boosts and penalties to output, upkeep or cost of this resource, and where they come from. Each line is a separate source with its own value; the lines are not one combined bonus:

- +6 Output from [Corporate Sovereign](https://www.stnewhorizons.org/ai/civics/civic_galactic_sovereign_megacorp.md) (`civic_galactic_sovereign_megacorp`) (`country_base_influence_produces_add`)
- +1 Output from [Honour Traditions Finished](https://www.stnewhorizons.org/ai/traditions/tr_honour_finish.md) (`tr_honour_finish`) (`country_base_influence_produces_add`)
- +1 Output from [Glory Traditions Finished](https://www.stnewhorizons.org/ai/traditions/tr_glory_finish.md) (`tr_glory_finish`) (`country_base_influence_produces_add`)
- +1 Output from [Harmony Traditions Finished](https://www.stnewhorizons.org/ai/traditions/tr_harmony_finish.md) (`tr_harmony_finish`) (`country_base_influence_produces_add`)
- -1 Output from [Lethargic Leadership](https://www.stnewhorizons.org/ai/civics/civic_lethargic_democracy.md) (`civic_lethargic_democracy`) (`country_influence_produces_add`)
- -1 Output from [Superiority Complex](https://www.stnewhorizons.org/ai/civics/civic_superior_democracy.md) (`civic_superior_democracy`) (`country_influence_produces_add`)
- +1 Output from [Klingon High Council](https://www.stnewhorizons.org/ai/authorities/auth_kdf_high_council.md) (`auth_kdf_high_council`) (`country_power_projection_influence_produces_add`)
- +0.5 Output from [Colonial Viceroys](https://www.stnewhorizons.org/ai/traditions/tr_domination_colonial_viceroys.md) (`tr_domination_colonial_viceroys`) (`country_traditions_influence_produces_add`)
- +0.25 Output from [The Grand Fleet](https://www.stnewhorizons.org/ai/edicts/edict_grand_fleet.md) (`edict_grand_fleet`) (`country_power_projection_influence_produces_add`)
- +0.02 Output from [Embassy Complex](https://www.stnewhorizons.org/ai/buildings/building_government_1_federation.md) (`building_government_1_federation`) (`country_influence_produces_add`)
- +100% Output from [Grasp the Void](https://www.stnewhorizons.org/ai/ascension_perks/ap_grasp_the_void.md) (`ap_grasp_the_void`) (`country_power_projection_influence_produces_mult`)
- +15% Output from [Tantalus Device](https://www.stnewhorizons.org/ai/relics/r_tantalus_device.md) (`r_tantalus_device`) (`rivalries_influence_produces_mult`)
- +10% Output from [Relentless Conquest](https://www.stnewhorizons.org/ai/civics/civic_relentless_conquest.md) (`civic_relentless_conquest`) (`country_influence_produces_mult`)
- +5% Output from [Better than Saurian Brandy](https://www.stnewhorizons.org/ai/relics/r_saurian_trophy.md) (`r_saurian_trophy`) (`country_influence_produces_mult`)
- +5% Output from [Confiscation Protocols](https://www.stnewhorizons.org/ai/traditions/tr_cardassian_2_2.md) (`tr_cardassian_2_2`) (`rivalries_influence_produces_mult`)
- +5% Output from [The will of the Dominion](https://www.stnewhorizons.org/ai/traditions/tr_dominion_2_3.md) (`tr_dominion_2_3`) (`country_influence_produces_mult`)
- +1% Output from [Primary Adjunct](https://www.stnewhorizons.org/ai/jobs/synapse_drone_borg.md) (`synapse_drone_borg`) (`country_power_projection_influence_produces_mult`)
- -50% Cost from [Shared Destiny](https://www.stnewhorizons.org/ai/ascension_perks/ap_shared_destiny.md) (`ap_shared_destiny`) (`subject_integration_influence_cost_mult`)
- -50% Cost from [Devouring Swarm](https://www.stnewhorizons.org/ai/civics/civic_hive_devouring_swarm.md) (`civic_hive_devouring_swarm`) (`country_starbase_influence_cost_mult`)
- +33% Cost from [Force of Will Traditions Finished](https://www.stnewhorizons.org/ai/traditions/tr_might_finish.md) (`tr_might_finish`) (`country_hostile_claim_influence_cost_mult`)
- -30% Cost from [Interstellar Dominion](https://www.stnewhorizons.org/ai/ascension_perks/ap_interstellar_dominion.md) (`ap_interstellar_dominion`) (`country_starbase_influence_cost_mult`)
- -30% Cost from [Interstellar Dominion](https://www.stnewhorizons.org/ai/ascension_perks/ap_interstellar_dominion.md) (`ap_interstellar_dominion`) (`country_claim_influence_cost_mult`)
- -30% Cost from [Determined Exterminator](https://www.stnewhorizons.org/ai/civics/civic_machine_terminator.md) (`civic_machine_terminator`) (`country_starbase_influence_cost_mult`)
- +25% Cost from [Never Surrender](https://www.stnewhorizons.org/ai/traditions/tr_unyielding_never_surrender.md) (`tr_unyielding_never_surrender`) (`country_hostile_claim_influence_cost_mult`)
- -20% Cost from [Victory Traditions](https://www.stnewhorizons.org/ai/traditions/tr_victory_adopt.md) (`tr_victory_adopt`) (`country_claim_influence_cost_mult`)
- -15% Cost from [Nationalistic Zeal](https://www.stnewhorizons.org/ai/civics/civic_nationalistic_zeal.md) (`civic_nationalistic_zeal`) (`country_claim_influence_cost_mult`)
- -10% Cost from [colAndor Scrolls](https://www.stnewhorizons.org/ai/relics/r_colAndor_scrolls.md) (`r_colAndor_scrolls`) (`country_claim_influence_cost_mult`)
- -10% Cost from [Reach for the Stars](https://www.stnewhorizons.org/ai/traditions/tr_expansion_reach_for_the_stars.md) (`tr_expansion_reach_for_the_stars`) (`country_starbase_influence_cost_mult`)
- -10% Cost from [Overwhelming Force](https://www.stnewhorizons.org/ai/traditions/tr_supremacy_overwhelming_force.md) (`tr_supremacy_overwhelming_force`) (`subject_integration_influence_cost_mult`)
- -10% Cost from [Nomadic Acquisition](https://www.stnewhorizons.org/ai/civics/civic_sona_2.md) (`civic_sona_2`) (`country_claim_influence_cost_mult`)
- -10% Cost from [Great Houses](https://www.stnewhorizons.org/ai/civics/civic_great_houses.md) (`civic_great_houses`) (`country_claim_influence_cost_mult`)
- -10% Cost from [Predatory Nature](https://www.stnewhorizons.org/ai/civics/civic_predatory_nature.md) (`civic_predatory_nature`) (`country_claim_influence_cost_mult`)
- -10% Cost from [Barbaric Society](https://www.stnewhorizons.org/ai/civics/civic_barbaric_society.md) (`civic_barbaric_society`) (`country_claim_influence_cost_mult`)

---

[Resources index](https://www.stnewhorizons.org/ai/resources/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
