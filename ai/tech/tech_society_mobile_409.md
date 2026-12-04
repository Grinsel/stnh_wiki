# Mobile Repair Depot

- **Type:** Technology
- **ID:** `tech_society_mobile_409`
- **Listed in:** [Technologies > Society > Statecraft](https://www.stnewhorizons.org/ai/tech/groups/society.statecraft.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/tech.html?focus=tech_society_mobile_409](https://www.stnewhorizons.org/tech.html?focus=tech_society_mobile_409)

## Properties

- **Area:** Society
- **Category:** Statecraft
- **Tier:** 6
- **Research cost:** 12000
- **Weight:** 60 (base weight for being offered as a research option)
- **Rare:** No
- **Dangerous:** No
- **Reverse-engineerable:** Yes
- **Species access:** All species
- **Icon:** `tech_society_mobile_409`

## Description

Due to our constant studies of field repairs we think we have made a significant breakthrough. By introducing this new component within our battleships we believe it can be an effective method to now act as the staging point that will send out mobile repair units to our surrounding ships that will automatically start repairing damaged parts of the affected ships out in space.

## Prerequisites (1)

All of these must be researched first:

- [Tricyclic Life Support System](https://www.stnewhorizons.org/ai/tech/tech_society_02260.md) (`tech_society_02260`)

## Leads to (1)

Technologies that list this one as a prerequisite:

- [Emergency Command Hologram](https://www.stnewhorizons.org/ai/tech/tech_society_02261.md) (`tech_society_02261`)

## Effects (9)

Effects "via component" are modifiers of that ship component (the wiki data collects them from the components that require this technology). They apply through the component, not as a bonus of the technology itself.

### Combat

- +7.50 Daily Hull Regen (`ship_hull_regen_add_static` = `7.5`; via component [Crew Suites](https://www.stnewhorizons.org/ai/components/utility_aux_crew_4.md) (`utility_aux_crew_4`))
- +0% Armor Hit Points (`ship_armor_mult` = `0.002`; via component [Crew Suites](https://www.stnewhorizons.org/ai/components/utility_aux_crew_4.md) (`utility_aux_crew_4`))
- +500% Docked Ship Hull Repair Speed (`ship_repair_hull_mult` = `5`; via component [Crew Suites](https://www.stnewhorizons.org/ai/components/utility_aux_crew_4.md) (`utility_aux_crew_4`))
- +9.00 Daily Armor Regen (`ship_armor_regen_add_static` = `9`; via component [Operations Station III](https://www.stnewhorizons.org/ai/components/utility_aux_operation_3.md) (`utility_aux_operation_3`))
- +9.00 Daily Hull Regen (`ship_hull_regen_add_static` = `9`; via component [Operations Station III](https://www.stnewhorizons.org/ai/components/utility_aux_operation_3.md) (`utility_aux_operation_3`))
- +0% Armor Hit Points (`ship_armor_mult` = `0.001`; via component [Operations Station III](https://www.stnewhorizons.org/ai/components/utility_aux_operation_3.md) (`utility_aux_operation_3`))
- +3.00 Daily Hull Regen (`ship_hull_regen_add_static` = `3`; via component [Mobile Repair Depot](https://www.stnewhorizons.org/ai/components/required_aura_battleship_repair_2.md) (`required_aura_battleship_repair_2`))
- +3.00 Daily Armor Regen (`ship_armor_regen_add_static` = `3`; via component [Mobile Repair Depot](https://www.stnewhorizons.org/ai/components/required_aura_battleship_repair_2.md) (`required_aura_battleship_repair_2`))

### Economy

- -5% Ships Energy Upkeep (`ships_energy_upkeep_mult` = `-0.05`; via component [Crew Suites](https://www.stnewhorizons.org/ai/components/utility_aux_crew_4.md) (`utility_aux_crew_4`))

## Unlocks

No unlocks are listed in the wiki data.

The in-game tooltip of this technology has a hand-written unlock entry (game script `prereqfor_desc`, kind `component`). Its title and text are not part of the wiki data, so they cannot be shown here. The wiki entries that require this technology are listed under "Required by other wiki entries" below.

## Required by other wiki entries (3)

These entries need this technology (they list it as a prerequisite):

### Ship components (3)

- [Mobile Repair Depot](https://www.stnewhorizons.org/ai/components/required_aura_battleship_repair_2.md) (`required_aura_battleship_repair_2`)
- [Crew Suites](https://www.stnewhorizons.org/ai/components/utility_aux_crew_4.md) (`utility_aux_crew_4`)
- [Operations Station III](https://www.stnewhorizons.org/ai/components/utility_aux_operation_3.md) (`utility_aux_operation_3`)

---

[Technologies index](https://www.stnewhorizons.org/ai/tech/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
