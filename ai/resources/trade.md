# Trade

- **Type:** Resource
- **ID:** `trade`
- **Listed in:** [Resources > Economic](index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=resources&select=trade](https://www.stnewhorizons.org/economy.html?tab=resources&select=trade)

## Info

- **Category:** STNH
- **Wiki group:** Economic
- **Shown by default on the wiki:** Yes
- **Tradable:** Yes
- **Max Stockpile:** 50000
- **Deficit modifier:** Trade Deficit (`trade_deficit`)
- **Data category:** `advanced`
- **Icon:** `trade`
- **File:** `00_strategic_resources.txt`

## Description

Trade represents the everyday economic activity, flow of commerce, and logistics capacity within an Empire. It is used for Ship Upkeep, Colony Upkeep, and to buy other resources. To increase: - Construct Buildings with Jobs that produce Trade - Build Mining Stations on interstellar trade deposits - Sell resources on the Market Click Trade to open the Databank Click in the menu to open the Market

## Prerequisites

No technology required.

## Producers (21)

Entries whose output (`produces`) includes this resource, with the flat amount:

### Jobs (11)

- [Civilian](../jobs/civilian.md) (`civilian`) +1
- [Regeneration](../jobs/alcove_drone.md) (`alcove_drone`) +1
- [Maintenance Drone](../jobs/maintenance_drone.md) (`maintenance_drone`) +1
- [Overlord Manager](../jobs/overlord_manager.md) (`overlord_manager`) +1
- [Doctor](../jobs/overlord_healthcare.md) (`overlord_healthcare`) +4
- [Supervisor](../jobs/low_tech_manager.md) (`low_tech_manager`) +2
- [Treasure Curator](../jobs/treasure_gatherer.md) (`treasure_gatherer`) +3
- [Tertiary Adjunct](../jobs/maintenance_drone_borg.md) (`maintenance_drone_borg`) +1
- [Custodian Drone](../jobs/maintenance_drone_robot.md) (`maintenance_drone_robot`) +1
- [Entertainer](../jobs/entertainer.md) (`entertainer`) +1
- [Clerk](../jobs/clerk.md) (`clerk`) +3

### Deposits (10)

- [+1](../deposits/d_trade_value_1.md) (`d_trade_value_1`) +1
- [+2](../deposits/d_trade_value_2.md) (`d_trade_value_2`) +2
- [+3](../deposits/d_trade_value_3.md) (`d_trade_value_3`) +3
- [+4](../deposits/d_trade_value_4.md) (`d_trade_value_4`) +4
- [+5](../deposits/d_trade_value_5.md) (`d_trade_value_5`) +5
- [+6](../deposits/d_trade_value_6.md) (`d_trade_value_6`) +6
- [+7](../deposits/d_trade_value_7.md) (`d_trade_value_7`) +7
- [+8](../deposits/d_trade_value_8.md) (`d_trade_value_8`) +8
- [+9](../deposits/d_trade_value_9.md) (`d_trade_value_9`) +9
- [+10](../deposits/d_trade_value_10.md) (`d_trade_value_10`) +10

## Consumers (5)

Entries whose upkeep includes this resource, with the flat amount:

### Edicts (5)

- [edict_edict_sth_civilian_freight_priority](../edicts/edict_sth_civilian_freight_priority.md) (`edict_sth_civilian_freight_priority`) -25
- [edict_edict_sth_interstellar_relief_network](../edicts/edict_sth_interstellar_relief_network.md) (`edict_sth_interstellar_relief_network`) -30
- [edict_edict_sth_ferengi_contract_ledger](../edicts/edict_sth_ferengi_contract_ledger.md) (`edict_sth_ferengi_contract_ledger`) -30
- [edict_edict_sth_cardassian_requisition_network](../edicts/edict_sth_cardassian_requisition_network.md) (`edict_sth_cardassian_requisition_network`) -35
- [edict_edict_sth_romulan_quiet_procurement](../edicts/edict_sth_romulan_quiet_procurement.md) (`edict_sth_romulan_quiet_procurement`) -35

## Modifiers Affecting This Resource (22)

Boosts and penalties to output, upkeep or cost of this resource, and where they come from. Each line is a separate source with its own value; the lines are not one combined bonus:

- +2 Output from [Nested Coordination](../traditions/tr_logistics_1.md) (`tr_logistics_1`) (`planet_traders_trade_produces_add`)
- +1 Output from [Autonomous Maintenance](../traditions/tr_logistics_3.md) (`tr_logistics_3`) (`planet_maintenance_drones_trade_produces_add`)
- +15% Output from [Trade District](../districts/district_farming_spec_commercial_trade.md) (`district_farming_spec_commercial_trade`) (`planet_jobs_trade_produces_mult`)
- +15% Output from [Opportunistic Traders](../civics/civic_opportunistic_traders.md) (`civic_opportunistic_traders`) (`country_trade_produces_mult`)
- +10% Output from [Logistics Traditions Finished](../traditions/tr_logistics_finish.md) (`tr_logistics_finish`) (`country_trade_produces_mult`)
- +10% Output from [Trans-Stellar Corporations](../traditions/tr_prosperity_interstellar_franchising.md) (`tr_prosperity_interstellar_franchising`) (`country_trade_produces_mult`)
- +10% Output from [Free Enterprise](../ascension_perks/ap_nihilistic_acquisition.md) (`ap_nihilistic_acquisition`) (`planet_jobs_trade_produces_mult`)
- +10% Output from [Free Traders](../civics/civic_free_traders.md) (`civic_free_traders`) (`country_trade_produces_mult`)
- +10% Output from [Slave Masters](../civics/civic_slaver_superior.md) (`civic_slaver_superior`) (`country_trade_produces_mult`)
- +10% Output from [Relentless Scavengers](../civics/civic_scavengers.md) (`civic_scavengers`) (`country_trade_produces_mult`)
- +10% Output from [Corporate](../authorities/auth_corporate.md) (`auth_corporate`) (`planet_jobs_trade_produces_mult`)
- +5% Output from [Xeno-Outreach Agency](../buildings/building_xeno_tourism_agency.md) (`building_xeno_tourism_agency`) (`planet_jobs_trade_produces_mult`)
- +5% Output from [Galactic Stock Exchange](../buildings/building_galactic_exchange.md) (`building_galactic_exchange`) (`planet_jobs_trade_produces_mult`)
- +5% Output from [The Tower of Commerce](../buildings/building_galactic_exchange_ferengi.md) (`building_galactic_exchange_ferengi`) (`planet_jobs_trade_produces_mult`)
- +5% Output from [Consulate](../districts/district_mining_spec_embassy_embassy.md) (`district_mining_spec_embassy_embassy`) (`planet_jobs_trade_produces_mult`)
- +5% Output from [Paris](../deposits/d_earth_paris.md) (`d_earth_paris`) (`planet_buildings_trade_produces_mult`)
- +5% Output from [edict_edict_sth_ferengi_contract_ledger](../edicts/edict_sth_ferengi_contract_ledger.md) (`edict_sth_ferengi_contract_ledger`) (`planet_jobs_trade_produces_mult`)
- +5% Output from [Trade Agreements](../traditions/tr_diplomacy_open_markets.md) (`tr_diplomacy_open_markets`) (`country_trade_produces_mult`)
- +5% Output from [Knowledge Mentorship](../civics/civic_memory_vault_corporate.md) (`civic_memory_vault_corporate`) (`country_trade_produces_mult`)
- +3% Output from [Slave Auctioneer](../jobs/slave_orion.md) (`slave_orion`) (`planet_buildings_trade_produces_mult`)
- +1% Output from [Secure Shipping](../traditions/tr_diplomacy_secure_shipping.md) (`tr_diplomacy_secure_shipping`) (`country_trade_produces_mult`)
- +0.5 Upkeep from [Mining Subsidies](../edicts/mining_subsidies_nomadic.md) (`mining_subsidies_nomadic`) (`planet_ark_harvester_trade_upkeep_add`)

---

[Resources index](index.md) | [All areas](../index.md)
