# Merchant Marines

- **Type:** Technology
- **ID:** `tech_society_02248`
- **Listed in:** [Technologies > Society > Statecraft](https://www.stnewhorizons.org/ai/tech/groups/society.statecraft.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/tech.html?focus=tech_society_02248](https://www.stnewhorizons.org/tech.html?focus=tech_society_02248)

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
- **Icon:** `tech_society_02248`

## Description

The supply and logistics required for vessels over the vast reaches of outer space require a radical new outlook on civilian and military vessels.

## Prerequisites (1)

All of these must be researched first:

- [Space Training](https://www.stnewhorizons.org/ai/tech/tech_society_21248.md) (`tech_society_21248`)

## Leads to (1)

Technologies that list this one as a prerequisite:

- [Interstellar Campaigns](https://www.stnewhorizons.org/ai/tech/tech_interstellar_campaigns.md) (`tech_interstellar_campaigns`)

## Effects (3)

Effects "via component" are modifiers of that ship component (the wiki data collects them from the components that require this technology). They apply through the component, not as a bonus of the technology itself.

### Combat

- +0% Armor Hit Points (`ship_armor_mult` = `0.001`) - carried by each of these 2 components separately; the bonus belongs to each component on its own and is not cumulative for the technology (not 2 times this value):
  - [Dicyclic Life Support System](https://www.stnewhorizons.org/ai/components/utility_aux_backup_2.md) (`utility_aux_backup_2`)
  - [Crew Bunks](https://www.stnewhorizons.org/ai/components/utility_aux_crew_2.md) (`utility_aux_crew_2`)
- +4.50 Daily Hull Regen (`ship_hull_regen_add_static` = `4.5`; via component [Crew Bunks](https://www.stnewhorizons.org/ai/components/utility_aux_crew_2.md) (`utility_aux_crew_2`))
- +4.50 Daily Armor Regen (`ship_armor_regen_add_static` = `4.5`; via component [Crew Bunks](https://www.stnewhorizons.org/ai/components/utility_aux_crew_2.md) (`utility_aux_crew_2`))

## Unlocks

No unlocks are listed in the wiki data.

The in-game tooltip of this technology has a hand-written unlock entry (game script `prereqfor_desc`, kind `custom`). Its title and text are not part of the wiki data, so they cannot be shown here. The wiki entries that require this technology are listed under "Required by other wiki entries" below.

## Required by other wiki entries (2)

These entries need this technology (they list it as a prerequisite):

### Ship components (2)

- [Dicyclic Life Support System](https://www.stnewhorizons.org/ai/components/utility_aux_backup_2.md) (`utility_aux_backup_2`)
- [Crew Bunks](https://www.stnewhorizons.org/ai/components/utility_aux_crew_2.md) (`utility_aux_crew_2`)

---

[Technologies index](https://www.stnewhorizons.org/ai/tech/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
