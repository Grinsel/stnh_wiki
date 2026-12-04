# Secondary Tactical Node

- **Type:** Technology
- **ID:** `tech_physics_01541`
- **Listed in:** [Technologies > Physics > Particles (part 1 of 2)](https://www.stnewhorizons.org/ai/tech/groups/physics.particles.part-1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/tech.html?focus=tech_physics_01541](https://www.stnewhorizons.org/tech.html?focus=tech_physics_01541)

## Properties

- **Area:** Physics
- **Category:** Particles
- **Tier:** 7
- **Research cost:** 16300
- **Weight:** 50 (base weight for being offered as a research option)
- **Rare:** No
- **Dangerous:** No
- **Reverse-engineerable:** Yes
- **Species access:** All species
- **Icon:** `tech_physics_01541`

## Description

A secondary tactical node allows for secondary tasks such as command and control, or tactical system scanning to be achieved without reducing the effectiveness of the primary consoles.

## Prerequisites (1)

All of these must be researched first:

- [Space-Time Theory](https://www.stnewhorizons.org/ai/tech/tech_physics_space-time_21.md) (`tech_physics_space-time_21`)

## Leads to (1)

Technologies that list this one as a prerequisite:

- [Exographic Targeting Sensor](https://www.stnewhorizons.org/ai/tech/tech_physics_particles_306.md) (`tech_physics_particles_306`)

## Effects (4)

Effects "via component" are modifiers of that ship component (the wiki data collects them from the components that require this technology). They apply through the component, not as a bonus of the technology itself.

### Combat

- +0.04 Ship Weapons Damage (`ship_weapon_damage` = `0.04`; via component [EPS Relay](https://www.stnewhorizons.org/ai/components/utility_medium_eps_3.md) (`utility_medium_eps_3`))
- +100 Armor Hit Points (`ship_armor_add` = `100`) - carried by each of these 2 components separately; the bonus belongs to each component on its own and is not cumulative for the technology (not 2 times this value):
  - [EPS Relay](https://www.stnewhorizons.org/ai/components/utility_medium_eps_3.md) (`utility_medium_eps_3`)
  - [Tactical Station II](https://www.stnewhorizons.org/ai/components/utility_medium_tactical_station_2.md) (`utility_medium_tactical_station_2`)
- +0% Armor Hit Points (`ship_armor_mult` = `0.001`) - carried by each of these 2 components separately; the bonus belongs to each component on its own and is not cumulative for the technology (not 2 times this value):
  - [EPS Relay](https://www.stnewhorizons.org/ai/components/utility_medium_eps_3.md) (`utility_medium_eps_3`)
  - [Tactical Station II](https://www.stnewhorizons.org/ai/components/utility_medium_tactical_station_2.md) (`utility_medium_tactical_station_2`)
- +0.02 Ship Weapons Damage (`ship_weapon_damage` = `0.02`; via component [Tactical Station II](https://www.stnewhorizons.org/ai/components/utility_medium_tactical_station_2.md) (`utility_medium_tactical_station_2`))

## Unlocks

No unlocks are listed in the wiki data.

The in-game tooltip of this technology has a hand-written unlock entry (game script `prereqfor_desc`, kind `component`). Its title and text are not part of the wiki data, so they cannot be shown here. The wiki entries that require this technology are listed under "Required by other wiki entries" below.

## Required by other wiki entries (2)

These entries need this technology (they list it as a prerequisite):

### Ship components (2)

- [EPS Relay](https://www.stnewhorizons.org/ai/components/utility_medium_eps_3.md) (`utility_medium_eps_3`)
- [Tactical Station II](https://www.stnewhorizons.org/ai/components/utility_medium_tactical_station_2.md) (`utility_medium_tactical_station_2`)

---

[Technologies index](https://www.stnewhorizons.org/ai/tech/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
