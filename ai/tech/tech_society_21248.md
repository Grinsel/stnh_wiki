# Space Training

- **Type:** Technology
- **ID:** `tech_society_21248`
- **Listed in:** [Technologies > Society > Statecraft](groups/society.statecraft.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/tech.html?focus=tech_society_21248](https://www.stnewhorizons.org/tech.html?focus=tech_society_21248)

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
- **Icon:** `tech_society_21248`

## Description

Operating within a zero-gravity environment and out in deep space requires a different kind of training to that used by armed forces in the past.

## Prerequisites

None (starting technology or no tech requirement).

## Leads to (1)

Technologies that list this one as a prerequisite:

- [Merchant Marines](tech_society_02248.md) (`tech_society_02248`)

## Effects (5)

Effects "via component" are modifiers of that ship component (the wiki data collects them from the components that require this technology). They apply through the component, not as a bonus of the technology itself.

### Combat

- +0% Armor Hit Points (`ship_armor_mult` = `0.001`) - carried by each of these 2 components separately; the bonus belongs to each component on its own and is not cumulative for the technology (not 2 times this value):
  - [Emergency Backup Systems](../components/utility_aux_backup_1.md) (`utility_aux_backup_1`)
  - [Crew Pods](../components/utility_aux_crew_1.md) (`utility_aux_crew_1`)
- +3.00 Daily Hull Regen (`ship_hull_regen_add_static` = `3`; via component [Crew Pods](../components/utility_aux_crew_1.md) (`utility_aux_crew_1`))
- +3.00 Daily Armor Regen (`ship_armor_regen_add_static` = `3`; via component [Crew Pods](../components/utility_aux_crew_1.md) (`utility_aux_crew_1`))
- +2.00 Daily Hull Regen (`ship_hull_regen_add_static` = `2`; via component [Cargo Bay](../components/utility_aux_cargo_2.md) (`utility_aux_cargo_2`))
- +1.00 Daily Armor Regen (`ship_armor_regen_add_static` = `1`; via component [Cargo Bay](../components/utility_aux_cargo_2.md) (`utility_aux_cargo_2`))

## Unlocks

None.

## Required by other wiki entries (3)

These entries need this technology (they list it as a prerequisite):

### Ship components (3)

- [Emergency Backup Systems](../components/utility_aux_backup_1.md) (`utility_aux_backup_1`)
- [Cargo Bay](../components/utility_aux_cargo_2.md) (`utility_aux_cargo_2`)
- [Crew Pods](../components/utility_aux_crew_1.md) (`utility_aux_crew_1`)

---

[Technologies index](index.md) | [All areas](../index.md)
