# Starbase Weapon Preference

- **Type:** Policy
- **ID:** `starbase_weapon_preference`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=starbase_weapon_preference](https://www.stnewhorizons.org/governments.html?tab=policies&select=starbase_weapon_preference)

## Properties

- **Options:** 3
- **File:** `06_policies_fleets_and_starbases.txt`
- **Name key:** `policy_starbase_weapon_preference`

## Description

Direct station designs toward a preferred weapon category. Changing policies in this category will force an update of all auto-designed ships and starbases.

(Text from localisation key `policy_starbase_weapon_preference_desc`; the interactive page looks up `starbase_weapon_preference_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Country type is **Fail text**
- Is player-controlled
- Is Nomadic: **no**

## Options (3)

Exactly one option of a policy is active at a time.

### Option 1: Energy Weapons

- **Option ID:** `starbase_weapon_preference_energy`

Description (not shown on the interactive page):

Automated station designs will favor energy-based weapons.

No modifiers listed.

#### AI weight of Energy Weapons

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **More likely (x10)** if Country flag *"preferred_starbase_weapon_energy"* is set

### Option 2: Kinetic Weapons

- **Option ID:** `starbase_weapon_preference_kinetic`

Description (not shown on the interactive page):

Automated station designs will favor kinetic projectile weapons.

No modifiers listed.

#### AI weight of Kinetic Weapons

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **More likely (x10)** if Country flag *"preferred_starbase_weapon_kinetic"* is set

### Option 3: Explosive Weapons

- **Option ID:** `starbase_weapon_preference_explosive`

Description (not shown on the interactive page):

Automated station designs will favor explosive weapons.

No modifiers listed.

#### Potential of Explosive Weapons

Conditions for this option to be available (potential; not shown on the interactive page):

- Has researched **Swarmer Missiles** OR Has researched **Whirlwind Missiles**

#### AI weight of Explosive Weapons

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **More likely (x10)** if Country flag *"preferred_starbase_weapon_explosive"* is set

## Set flags

- preferred_starbase_weapon_energy
- preferred_starbase_weapon_explosive
- preferred_starbase_weapon_kinetic

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
