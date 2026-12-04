# Weapon Preference

- **Type:** Policy
- **ID:** `weapon_preference`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=weapon_preference](https://www.stnewhorizons.org/governments.html?tab=policies&select=weapon_preference)

## Properties

- **Options:** 4
- **File:** `06_policies_fleets_and_starbases.txt`
- **Name key:** `policy_weapon_preference`

## Description

Direct automated ship designs and weapon research programs toward a preferred weapon category. Changing policies in this category will force an update of all auto-designed ships and starbases.

(Text from localisation key `policy_weapon_preference_desc`; the interactive page looks up `weapon_preference_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Country type is **Fail text**
- Is player-controlled OR Global flag *"game_started"* is set

## Options (4)

Exactly one option of a policy is active at a time.

### Option 1: Energy Weapons

- **Option ID:** `weapon_preference_energy`

Description (not shown on the interactive page):

Automated ship designs and weapon research programs will favor energy-based weapons.

No modifiers listed.

#### AI weight of Energy Weapons

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **More likely (x10)** if Country flag *"preferred_weapon_energy"* is set

### Option 2: Kinetic Weapons

- **Option ID:** `weapon_preference_kinetic`

Description (not shown on the interactive page):

Automated ship designs and weapon research programs will favor kinetic projectile weapons.

No modifiers listed.

#### AI weight of Kinetic Weapons

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **More likely (x10)** if Country flag *"preferred_weapon_kinetic"* is set

### Option 3: Explosive Weapons

- **Option ID:** `weapon_preference_explosive`

Description (not shown on the interactive page):

Automated ship designs and weapon research programs will favor missiles and torpedoes.

No modifiers listed.

#### AI weight of Explosive Weapons

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **More likely (x10)** if Country flag *"preferred_weapon_explosive"* is set

### Option 4: Strike Craft

- **Option ID:** `weapon_preference_strike_craft`

Description (not shown on the interactive page):

Automated ship designs and weapon research programs will favor strike craft squadrons.

No modifiers listed.

#### AI weight of Strike Craft

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **More likely (x10)** if Country flag *"preferred_weapon_strike_craft"* is set

## Set flags

- preferred_weapon_energy
- preferred_weapon_explosive
- preferred_weapon_kinetic
- preferred_weapon_strike_craft

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
