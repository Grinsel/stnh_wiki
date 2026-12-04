# Defense Platform Protocols

- **Type:** Policy
- **ID:** `defense_platform_protocols`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=defense_platform_protocols](https://www.stnewhorizons.org/governments.html?tab=policies&select=defense_platform_protocols)

## Properties

- **Options:** 5
- **File:** `06_policies_fleets_and_starbases.txt`
- **Name key:** `policy_defense_platform_protocols`

## Description

Selects the standing defensive doctrine used by starbases and their fixed defenses.

## Potential

Conditions for this policy to exist for an empire (potential):

- Has researched **Starbase Construction**

## Options (5)

Exactly one option of a policy is active at a time.

### Option 1: Routine Readiness

- **Option ID:** `defense_platform_standard`
- **Policy flags:** `sth_starbase_doctrine_routine_readiness`

Description (not shown on the interactive page):

Maintain standard watch rotations and defensive readiness without additional cost.

No modifiers listed.

#### AI weight of Routine Readiness

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 100

### Option 2: Perimeter Sensor Net

- **Option ID:** `defense_platform_synchronized_shielding`
- **Policy flags:** `sth_starbase_doctrine_perimeter_sensor_net`

Description (not shown on the interactive page):

Link starbase and platform sensors into an early-warning grid, extending defensive firing solutions.

No modifiers listed.

#### AI weight of Perimeter Sensor Net

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 25
- **More likely (x2)** if
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic OR Has **Pacifist** ethic OR Has **Fanatic Pacifist** ethic

### Option 3: Reinforced Defensive Grid

- **Option ID:** `defense_platform_reinforced_plating`
- **Policy flags:** `sth_starbase_doctrine_reinforced_defensive_grid`

Description (not shown on the interactive page):

Route additional power to structural integrity fields, armour reinforcement, and shield emitters at key strongpoints.

No modifiers listed.

#### AI weight of Reinforced Defensive Grid

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 20
- **More likely (x3)** if
  - Has **Militarist** ethic OR Has **Fanatic Militarist** ethic OR Has **Authoritarian** ethic OR Has **Fanatic Authoritarian** ethic

### Option 4: Tactical Fire-Control

- **Option ID:** `defense_platform_resilient_frames`
- **Policy flags:** `sth_starbase_doctrine_tactical_fire_control`

Description (not shown on the interactive page):

Assign tactical operations officers to coordinate target tracking and weapons fire across fixed defenses.

No modifiers listed.

#### AI weight of Tactical Fire-Control

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 15
- **More likely (x4)** if
  - Has **Militarist** ethic OR Has **Fanatic Militarist** ethic

### Option 5: Civil Defence Protocols

- **Option ID:** `defense_platform_provocation_arrays`
- **Policy flags:** `sth_starbase_doctrine_civil_defence_protocols`

Description (not shown on the interactive page):

Coordinate emergency services, shelter networks, and planetary defense forces during an attack.

#### Modifiers of Civil Defence Protocols

Effects while this option is active:

- **Modifier:**
  - -15% Orbital Bombardment Damage
  - +15% Army Defense Health Mult
  - +10% Defense Army Damage

#### AI weight of Civil Defence Protocols

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 15
- **More likely (x3)** if
  - Has **Pacifist** ethic OR Has **Fanatic Pacifist** ethic OR Has **Egalitarian** ethic OR Has **Fanatic Egalitarian** ethic

## Mentioned in this entry (1)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Technologies (1)

- [Starbase Construction](https://www.stnewhorizons.org/ai/tech/tech_starbase_1.md) (`tech_starbase_1`) - in: potential

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
