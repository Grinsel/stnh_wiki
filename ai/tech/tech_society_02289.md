# Vacuum Pressure Nanite Injector

- **Type:** Technology
- **ID:** `tech_society_02289`
- **Listed in:** [Technologies > Society > Statecraft](https://www.stnewhorizons.org/ai/tech/groups/society.statecraft.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/tech.html?focus=tech_society_02289](https://www.stnewhorizons.org/tech.html?focus=tech_society_02289)

## Properties

- **Area:** Society
- **Category:** Statecraft
- **Tier:** 9
- **Research cost:** 27200
- **Weight:** 40 (base weight for being offered as a research option)
- **Rare:** No
- **Dangerous:** No
- **Reverse-engineerable:** Yes
- **Species access:** All species
- **Icon:** `tech_society_02289`

## Description

When exposed to the null pressure of vacuum, traditional repair nanites and repair procedures report a very low success rate. By installing redundant vacuum pressure injectors across the Collective's vessels, repair procedures can be undertaken even when a vessel is heavily damaged.

## Prerequisites (1)

All of these must be researched first:

- [Shielded Thoracic Assembly](https://www.stnewhorizons.org/ai/tech/tech_society_statecraft_989.md) (`tech_society_statecraft_989`)

## Leads to (1)

Technologies that list this one as a prerequisite:

- [Combat Adaptation Algorithms](https://www.stnewhorizons.org/ai/tech/tech_society_02291.md) (`tech_society_02291`)

## Effects (5)

Effects "via component" are modifiers of that ship component (the wiki data collects them from the components that require this technology). They apply through the component, not as a bonus of the technology itself.

### Combat

- +20.00 Daily Hull Regen (`ship_hull_regen_add_static` = `20`; via component [Shielded Recharge Assembly](https://www.stnewhorizons.org/ai/components/utility_aux_borg_alcove_4.md) (`utility_aux_borg_alcove_4`))
- +20.00 Daily Armor Regen (`ship_armor_regen_add_static` = `20`; via component [Shielded Recharge Assembly](https://www.stnewhorizons.org/ai/components/utility_aux_borg_alcove_4.md) (`utility_aux_borg_alcove_4`))
- +0% Armor Hit Points (`ship_armor_mult` = `0.001`; via component [Shielded Recharge Assembly](https://www.stnewhorizons.org/ai/components/utility_aux_borg_alcove_4.md) (`utility_aux_borg_alcove_4`))
- +6.00 Daily Hull Regen (`ship_hull_regen_add_static` = `6`) - carried by each of these 3 components separately; the bonus belongs to each component on its own and is not cumulative for the technology (not 3 times this value):
  - [Nanite Projector IV](https://www.stnewhorizons.org/ai/components/required_aura_destroyer_borg_repair_4.md) (`required_aura_destroyer_borg_repair_4`)
  - [Nanite Projector IV](https://www.stnewhorizons.org/ai/components/required_aura_cruiser_borg_repair_4.md) (`required_aura_cruiser_borg_repair_4`)
  - [Nanite Projector IV](https://www.stnewhorizons.org/ai/components/required_aura_battleship_borg_repair_4.md) (`required_aura_battleship_borg_repair_4`)
- +6.00 Daily Armor Regen (`ship_armor_regen_add_static` = `6`) - carried by each of these 3 components separately; the bonus belongs to each component on its own and is not cumulative for the technology (not 3 times this value):
  - [Nanite Projector IV](https://www.stnewhorizons.org/ai/components/required_aura_destroyer_borg_repair_4.md) (`required_aura_destroyer_borg_repair_4`)
  - [Nanite Projector IV](https://www.stnewhorizons.org/ai/components/required_aura_cruiser_borg_repair_4.md) (`required_aura_cruiser_borg_repair_4`)
  - [Nanite Projector IV](https://www.stnewhorizons.org/ai/components/required_aura_battleship_borg_repair_4.md) (`required_aura_battleship_borg_repair_4`)

## Unlocks

### District

- Research Node
- Admin Hive

The in-game tooltip of this technology has 2 hand-written unlock entries (game script `prereqfor_desc`, kind `component`, `custom`). Their titles and texts are not part of the wiki data, so they cannot be shown here. The wiki entries that require this technology are listed under "Required by other wiki entries" below.

## Required by other wiki entries (4)

These entries need this technology (they list it as a prerequisite):

### Ship components (4)

- [Nanite Projector IV](https://www.stnewhorizons.org/ai/components/required_aura_battleship_borg_repair_4.md) (`required_aura_battleship_borg_repair_4`)
- [Nanite Projector IV](https://www.stnewhorizons.org/ai/components/required_aura_cruiser_borg_repair_4.md) (`required_aura_cruiser_borg_repair_4`)
- [Nanite Projector IV](https://www.stnewhorizons.org/ai/components/required_aura_destroyer_borg_repair_4.md) (`required_aura_destroyer_borg_repair_4`)
- [Shielded Recharge Assembly](https://www.stnewhorizons.org/ai/components/utility_aux_borg_alcove_4.md) (`utility_aux_borg_alcove_4`)

## Faction availability

The data marks this technology for these factions:

- Borg: Available (condition: `uses_trigger`)

---

[Technologies index](https://www.stnewhorizons.org/ai/tech/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
