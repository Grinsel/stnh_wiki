# Inertia Manipulation

- **Type:** Technology
- **ID:** `tech_engineering_inertial_629`
- **Listed in:** [Technologies > Engineering > Materials](https://www.stnewhorizons.org/ai/tech/groups/engineering.materials.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/tech.html?focus=tech_engineering_inertial_629](https://www.stnewhorizons.org/tech.html?focus=tech_engineering_inertial_629)

## Properties

- **Area:** Engineering
- **Category:** Materials
- **Tier:** 1
- **Research cost:** 550
- **Weight:** 750 (base weight for being offered as a research option)
- **Rare:** No
- **Dangerous:** No
- **Reverse-engineerable:** Yes
- **Species access:** All species
- **Icon:** `tech_engineering_inertial_629`

## Description

The lack of motion-resisting forces in space allows starships to generate extreme acceleration compared to atmospheric craft. This poses a threat to the safety of our crews, and we must hastily find a way of managing their effect on the ship. Early proposals are focusing on using graviton manipulations or gyroscopic technology, but it is likely that new forms of technology will quickly emerge.

## Prerequisites (1)

All of these must be researched first:

- [Emergency Backup Systems](https://www.stnewhorizons.org/ai/tech/tech_emergency_backup.md) (`tech_emergency_backup`)

## Leads to (4)

Technologies that list this one as a prerequisite:

- [Advanced Field Manipulations](https://www.stnewhorizons.org/ai/tech/tech_physics_advanced_84.md) (`tech_physics_advanced_84`)
- [Attenuated Graviton Beam](https://www.stnewhorizons.org/ai/tech/tech_physics_tractor_122.md) (`tech_physics_tractor_122`)
- [Optimal Bridge Design](https://www.stnewhorizons.org/ai/tech/tech_society_tactical-optimal_399.md) (`tech_society_tactical-optimal_399`)
- [Secondary Plasmadyne Relay](https://www.stnewhorizons.org/ai/tech/tech_physics_01503.md) (`tech_physics_01503`)

## Effects (7)

Effects "via component" are modifiers of that ship component (the wiki data collects them from the components that require this technology). They apply through the component, not as a bonus of the technology itself.

### Combat

- +5.00 Daily Armor Regen (`ship_armor_regen_add_static` = `5`; via component [Operations Station](https://www.stnewhorizons.org/ai/components/utility_aux_operation_1.md) (`utility_aux_operation_1`))
- +5.00 Daily Hull Regen (`ship_hull_regen_add_static` = `5`; via component [Operations Station](https://www.stnewhorizons.org/ai/components/utility_aux_operation_1.md) (`utility_aux_operation_1`))
- +0% Armor Hit Points (`ship_armor_mult` = `0.001`) - carried by each of these 2 components separately; the bonus belongs to each component on its own and is not cumulative for the technology (not 2 times this value):
  - [Operations Station](https://www.stnewhorizons.org/ai/components/utility_aux_operation_1.md) (`utility_aux_operation_1`)
  - [Solid-State Afterburner](https://www.stnewhorizons.org/ai/components/utility_large_afterburner_1.md) (`utility_large_afterburner_1`)
- -5 Accuracy (`ship_accuracy_add` = `-5`; via component [Low Profile Signature Stealth Hull](https://www.stnewhorizons.org/ai/components/utility_large_stealth_hull_1.md) (`utility_large_stealth_hull_1`))
- +100 Armor Hit Points (`ship_armor_add` = `100`; via component [Solid-State Afterburner](https://www.stnewhorizons.org/ai/components/utility_large_afterburner_1.md) (`utility_large_afterburner_1`))

### Ships

- -5 Tracking (`ship_tracking_add` = `-5`; via component [Low Profile Signature Stealth Hull](https://www.stnewhorizons.org/ai/components/utility_large_stealth_hull_1.md) (`utility_large_stealth_hull_1`))
- +6% Sublight Speed (`ship_speed_mult` = `0.06`; via component [Solid-State Afterburner](https://www.stnewhorizons.org/ai/components/utility_large_afterburner_1.md) (`utility_large_afterburner_1`))

## Unlocks

None.

## Required by other wiki entries (3)

These entries need this technology (they list it as a prerequisite):

### Ship components (3)

- [Operations Station](https://www.stnewhorizons.org/ai/components/utility_aux_operation_1.md) (`utility_aux_operation_1`)
- [Solid-State Afterburner](https://www.stnewhorizons.org/ai/components/utility_large_afterburner_1.md) (`utility_large_afterburner_1`)
- [Low Profile Signature Stealth Hull](https://www.stnewhorizons.org/ai/components/utility_large_stealth_hull_1.md) (`utility_large_stealth_hull_1`)

---

[Technologies index](https://www.stnewhorizons.org/ai/tech/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
