# EPS Manifold

- **Type:** Technology
- **ID:** `tech_physics_particles_301`
- **Listed in:** [Technologies > Physics > Particles](groups/physics.particles.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/tech.html?focus=tech_physics_particles_301](https://www.stnewhorizons.org/tech.html?focus=tech_physics_particles_301)

## Properties

- **Area:** Physics
- **Category:** Particles
- **Tier:** 2
- **Research cost:** 1500
- **Weight:** 200 (base weight for being offered as a research option)
- **Rare:** No
- **Dangerous:** No
- **Reverse-engineerable:** Yes
- **Species access:** All species
- **Icon:** `tech_physics_particles_301`

## Description

Linking the EPS manifolds directly into our weapon systems allows the rapid transfer of power to weapon systems that require it.

## Prerequisites (3)

All of these must be researched first:

- [Secondary Plasmadyne Relay](tech_physics_01503.md) (`tech_physics_01503`)
- [Tallonian Crystal Mining](tech_engineering_materials_1421.md) (`tech_engineering_materials_1421`)
- [Space Superiority](tech_society_space_393.md) (`tech_society_space_393`)

## Leads to (2)

Technologies that list this one as a prerequisite:

- [Aceton Assimilator](tech_physics_aceton_133.md) (`tech_physics_aceton_133`)
- [Phase Interlocker Customisation](tech_phase_interlocker_spec.md) (`tech_phase_interlocker_spec`)

## Effects (4)

Effects "via component" are modifiers of that ship component (the wiki data collects them from the components that require this technology). They apply through the component, not as a bonus of the technology itself.

### Combat

- +0.10 Ship Weapons Damage (`ship_weapon_damage` = `0.1`; via component [Tactical Console](../components/required_tactical_tactical.md) (`required_tactical_tactical`))
- +0.03 Ship Weapons Damage (`ship_weapon_damage` = `0.03`; via component [EPS Manifold](../components/utility_medium_eps_2.md) (`utility_medium_eps_2`))
- +100 Armor Hit Points (`ship_armor_add` = `100`) - carried by each of these 2 components separately; the bonus belongs to each component on its own and is not cumulative for the technology (not 2 times this value):
  - [EPS Manifold](../components/utility_medium_eps_2.md) (`utility_medium_eps_2`)
  - [Wide-Dispersal Pattern](../components/utility_medium_scatter_1.md) (`utility_medium_scatter_1`)
- +0% Armor Hit Points (`ship_armor_mult` = `0.001`) - carried by each of these 2 components separately; the bonus belongs to each component on its own and is not cumulative for the technology (not 2 times this value):
  - [EPS Manifold](../components/utility_medium_eps_2.md) (`utility_medium_eps_2`)
  - [Wide-Dispersal Pattern](../components/utility_medium_scatter_1.md) (`utility_medium_scatter_1`)

## Unlocks

No unlocks are listed in the wiki data.

The in-game tooltip of this technology has a hand-written unlock entry (game script `prereqfor_desc`, kind `component`). Its title and text are not part of the wiki data, so they cannot be shown here. The wiki entries that require this technology are listed under "Required by other wiki entries" below.

## Required by other wiki entries (3)

These entries need this technology (they list it as a prerequisite):

### Ship components (3)

- [Tactical Console](../components/required_tactical_tactical.md) (`required_tactical_tactical`)
- [EPS Manifold](../components/utility_medium_eps_2.md) (`utility_medium_eps_2`)
- [Wide-Dispersal Pattern](../components/utility_medium_scatter_1.md) (`utility_medium_scatter_1`)

---

[Technologies index](index.md) | [All areas](../index.md)
