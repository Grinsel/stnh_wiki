# Autonomous Regeneration Sequencer

- **Type:** Technology
- **ID:** `tech_society_statecraft_983`
- **Listed in:** [Technologies > Society > Statecraft](https://www.stnewhorizons.org/ai/tech/groups/society.statecraft.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/tech.html?focus=tech_society_statecraft_983](https://www.stnewhorizons.org/tech.html?focus=tech_society_statecraft_983)

## Properties

- **Area:** Society
- **Category:** Statecraft
- **Tier:** 1
- **Research cost:** 550
- **Weight:** 110 (base weight for being offered as a research option)
- **Rare:** No
- **Dangerous:** No
- **Reverse-engineerable:** Yes
- **Species access:** All species
- **Icon:** `tech_society_statecraft_983`

## Description

Detecting damage early and repairing it without needing to confirm with the Collective enables our vessels to undertake rapid repairs, even in the heat of battle.

## Prerequisites (3)

All of these must be researched first:

- [Defense Node](https://www.stnewhorizons.org/ai/tech/tech_society_12355.md) (`tech_society_12355`)
- [Armoured Exo-Plating](https://www.stnewhorizons.org/ai/tech/tech_society_statecraft_1764.md) (`tech_society_statecraft_1764`)
- [Cortical Processing Unit](https://www.stnewhorizons.org/ai/tech/tech_cortical_processing.md) (`tech_cortical_processing`)

## Leads to (1)

Technologies that list this one as a prerequisite:

- [Will of the Collective](https://www.stnewhorizons.org/ai/tech/tech_society_statecraft_984.md) (`tech_society_statecraft_984`)

## Effects (5)

Effects "via component" are modifiers of that ship component (the wiki data collects them from the components that require this technology). They apply through the component, not as a bonus of the technology itself.

### Combat

- +12.00 Daily Hull Regen (`ship_hull_regen_add_static` = `12`; via component [Alcove Bay II](https://www.stnewhorizons.org/ai/components/utility_aux_borg_alcove_2.md) (`utility_aux_borg_alcove_2`))
- +12.00 Daily Armor Regen (`ship_armor_regen_add_static` = `12`; via component [Alcove Bay II](https://www.stnewhorizons.org/ai/components/utility_aux_borg_alcove_2.md) (`utility_aux_borg_alcove_2`))
- +0% Armor Hit Points (`ship_armor_mult` = `0.001`; via component [Alcove Bay II](https://www.stnewhorizons.org/ai/components/utility_aux_borg_alcove_2.md) (`utility_aux_borg_alcove_2`))
- +4.00 Daily Hull Regen (`ship_hull_regen_add_static` = `4`) - carried by each of these 3 components separately; the bonus belongs to each component on its own and is not cumulative for the technology (not 3 times this value):
  - [Nanite Projector II](https://www.stnewhorizons.org/ai/components/required_aura_destroyer_borg_repair_2.md) (`required_aura_destroyer_borg_repair_2`)
  - [Nanite Projector II](https://www.stnewhorizons.org/ai/components/required_aura_cruiser_borg_repair_2.md) (`required_aura_cruiser_borg_repair_2`)
  - [Nanite Projector II](https://www.stnewhorizons.org/ai/components/required_aura_battleship_borg_repair_2.md) (`required_aura_battleship_borg_repair_2`)
- +4.00 Daily Armor Regen (`ship_armor_regen_add_static` = `4`) - carried by each of these 3 components separately; the bonus belongs to each component on its own and is not cumulative for the technology (not 3 times this value):
  - [Nanite Projector II](https://www.stnewhorizons.org/ai/components/required_aura_destroyer_borg_repair_2.md) (`required_aura_destroyer_borg_repair_2`)
  - [Nanite Projector II](https://www.stnewhorizons.org/ai/components/required_aura_cruiser_borg_repair_2.md) (`required_aura_cruiser_borg_repair_2`)
  - [Nanite Projector II](https://www.stnewhorizons.org/ai/components/required_aura_battleship_borg_repair_2.md) (`required_aura_battleship_borg_repair_2`)

## Unlocks

### District

- Research Node
- Admin Hive

The in-game tooltip of this technology has 2 hand-written unlock entries (game script `prereqfor_desc`, kind `component`, `custom`). Their titles and texts are not part of the wiki data, so they cannot be shown here. The wiki entries that require this technology are listed under "Required by other wiki entries" below.

## Required by other wiki entries (4)

These entries need this technology (they list it as a prerequisite):

### Ship components (4)

- [Nanite Projector II](https://www.stnewhorizons.org/ai/components/required_aura_battleship_borg_repair_2.md) (`required_aura_battleship_borg_repair_2`)
- [Nanite Projector II](https://www.stnewhorizons.org/ai/components/required_aura_cruiser_borg_repair_2.md) (`required_aura_cruiser_borg_repair_2`)
- [Nanite Projector II](https://www.stnewhorizons.org/ai/components/required_aura_destroyer_borg_repair_2.md) (`required_aura_destroyer_borg_repair_2`)
- [Alcove Bay II](https://www.stnewhorizons.org/ai/components/utility_aux_borg_alcove_2.md) (`utility_aux_borg_alcove_2`)

## Faction availability

The data marks this technology for these factions:

- Borg: Available (condition: `uses_trigger`)

---

[Technologies index](https://www.stnewhorizons.org/ai/tech/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
