# Cortical Processing Unit

- **Type:** Technology
- **ID:** `tech_cortical_processing`
- **Listed in:** [Technologies > Society > Statecraft](https://www.stnewhorizons.org/ai/tech/groups/society.statecraft.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/tech.html?focus=tech_cortical_processing](https://www.stnewhorizons.org/tech.html?focus=tech_cortical_processing)

## Properties

- **Area:** Society
- **Category:** Statecraft
- **Tier:** 0
- **Research cost:** 0
- **Weight:** 0 (base weight for being offered as a research option)
- **Rare:** No
- **Dangerous:** No
- **Reverse-engineerable:** Yes
- **Species access:** All species
- **Icon:** `tech_cortical_processing`

## Description

The Collective gathers a vast amount of information. We need a way to better assimilate and disseminate this data. Combining our advanced knowledge of computational systems with our cyborg nature, we should be able to create a type of cortical processing subunit. Each unit will be responsible for sorting and distributing data to the drones aboard a vessel or unicomplex.

## Prerequisites

None (starting technology or no tech requirement).

## Leads to (1)

Technologies that list this one as a prerequisite:

- [Autonomous Regeneration Sequencer](https://www.stnewhorizons.org/ai/tech/tech_society_statecraft_983.md) (`tech_society_statecraft_983`)

## Effects (5)

Effects "via component" are modifiers of that ship component (the wiki data collects them from the components that require this technology). They apply through the component, not as a bonus of the technology itself.

### Combat

- +8.00 Daily Hull Regen (`ship_hull_regen_add_static` = `8`; via component [Alcove Bay](https://www.stnewhorizons.org/ai/components/utility_aux_borg_alcove_1.md) (`utility_aux_borg_alcove_1`))
- +8.00 Daily Armor Regen (`ship_armor_regen_add_static` = `8`; via component [Alcove Bay](https://www.stnewhorizons.org/ai/components/utility_aux_borg_alcove_1.md) (`utility_aux_borg_alcove_1`))
- +0% Armor Hit Points (`ship_armor_mult` = `0.001`; via component [Alcove Bay](https://www.stnewhorizons.org/ai/components/utility_aux_borg_alcove_1.md) (`utility_aux_borg_alcove_1`))
- +3.00 Daily Hull Regen (`ship_hull_regen_add_static` = `3`) - carried by each of these 3 components separately; the bonus belongs to each component on its own and is not cumulative for the technology (not 3 times this value):
  - [Nanite Projector](https://www.stnewhorizons.org/ai/components/required_aura_destroyer_borg_repair_1.md) (`required_aura_destroyer_borg_repair_1`)
  - [Nanite Projector](https://www.stnewhorizons.org/ai/components/required_aura_cruiser_borg_repair_1.md) (`required_aura_cruiser_borg_repair_1`)
  - [Nanite Projector](https://www.stnewhorizons.org/ai/components/required_aura_battleship_borg_repair_1.md) (`required_aura_battleship_borg_repair_1`)
- +3.00 Daily Armor Regen (`ship_armor_regen_add_static` = `3`) - carried by each of these 3 components separately; the bonus belongs to each component on its own and is not cumulative for the technology (not 3 times this value):
  - [Nanite Projector](https://www.stnewhorizons.org/ai/components/required_aura_destroyer_borg_repair_1.md) (`required_aura_destroyer_borg_repair_1`)
  - [Nanite Projector](https://www.stnewhorizons.org/ai/components/required_aura_cruiser_borg_repair_1.md) (`required_aura_cruiser_borg_repair_1`)
  - [Nanite Projector](https://www.stnewhorizons.org/ai/components/required_aura_battleship_borg_repair_1.md) (`required_aura_battleship_borg_repair_1`)

## Unlocks

No unlocks are listed in the wiki data.

The in-game tooltip of this technology has a hand-written unlock entry (game script `prereqfor_desc`, kind `component`). Its title and text are not part of the wiki data, so they cannot be shown here. The wiki entries that require this technology are listed under "Required by other wiki entries" below.

## Required by other wiki entries (4)

These entries need this technology (they list it as a prerequisite):

### Ship components (4)

- [Nanite Projector](https://www.stnewhorizons.org/ai/components/required_aura_battleship_borg_repair_1.md) (`required_aura_battleship_borg_repair_1`)
- [Nanite Projector](https://www.stnewhorizons.org/ai/components/required_aura_cruiser_borg_repair_1.md) (`required_aura_cruiser_borg_repair_1`)
- [Nanite Projector](https://www.stnewhorizons.org/ai/components/required_aura_destroyer_borg_repair_1.md) (`required_aura_destroyer_borg_repair_1`)
- [Alcove Bay](https://www.stnewhorizons.org/ai/components/utility_aux_borg_alcove_1.md) (`utility_aux_borg_alcove_1`)

## Faction availability

The data marks this technology for these factions:

- Borg: Available (condition: `uses_trigger`)

---

[Technologies index](https://www.stnewhorizons.org/ai/tech/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
