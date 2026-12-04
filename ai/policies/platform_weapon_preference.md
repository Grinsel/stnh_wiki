# Weapon Preferences (Defense Platforms)

- **Type:** Policy
- **ID:** `platform_weapon_preference`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=platform_weapon_preference](https://www.stnewhorizons.org/governments.html?tab=policies&select=platform_weapon_preference)

## Properties

- **Options:** 4
- **File:** `06_policies_fleets_and_starbases.txt`
- **Name key:** `policy_platform_weapon_preference`

## Description

Direct automated defense platform designs toward a preferred weapon category. Changing policies in this category will force an update of all auto-designed ships and starbases.

(Text from localisation key `policy_platform_weapon_preference_desc`; the interactive page looks up `platform_weapon_preference_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Country type is **Fail text**
- Is player-controlled
- Is Nomadic: **no**

## Options (4)

Exactly one option of a policy is active at a time.

### Option 1: Energy Weapons

- **Option ID:** `platform_weapon_preference_energy`

Description (not shown on the interactive page):

Automated defense platform designs will favor energy weapons.

No modifiers listed.

#### AI weight of Energy Weapons

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **More likely (x10)** if Country flag *"preferred_platform_weapon_energy"* is set

### Option 2: Kinetic Weapons

- **Option ID:** `platform_weapon_preference_kinetic`

Description (not shown on the interactive page):

Automated defense platform designs will favor kinetic weapons.

No modifiers listed.

#### AI weight of Kinetic Weapons

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **More likely (x10)** if Country flag *"preferred_platform_weapon_kinetic"* is set

### Option 3: Explosive Weapons

- **Option ID:** `platform_weapon_preference_explosive`

Description (not shown on the interactive page):

Automated defense platform designs will favor explosive weapons.

No modifiers listed.

#### AI weight of Explosive Weapons

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **More likely (x10)** if Country flag *"preferred_platform_weapon_explosive"* is set

### Option 4: Strike Craft

- **Option ID:** `platform_weapon_preference_strike_craft`

Description (not shown on the interactive page):

Automated defense platform designs will favor strike craft.

No modifiers listed.

#### AI weight of Strike Craft

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **More likely (x10)** if Country flag *"preferred_platform_weapon_strike_craft"* is set

## Set flags

- preferred_platform_weapon_energy
- preferred_platform_weapon_explosive
- preferred_platform_weapon_kinetic
- preferred_platform_weapon_strike_craft

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
