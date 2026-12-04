# Weapon Preferences (Arkships)

- **Type:** Policy
- **ID:** `arkship_weapon_preference`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=arkship_weapon_preference](https://www.stnewhorizons.org/governments.html?tab=policies&select=arkship_weapon_preference)

## Properties

- **Options:** 3
- **File:** `06_policies_fleets_and_starbases.txt`
- **Name key:** `policy_arkship_weapon_preference`

## Description

Direct Arkships toward a preferred weapon category. Changing policies in this category will force an update of all auto-designed ships and starbases.

(Text from localisation key `policy_arkship_weapon_preference_desc`; the interactive page looks up `arkship_weapon_preference_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Country type is **Fail text**
- Is player-controlled
- Is Nomadic: **yes**

## Options (3)

Exactly one option of a policy is active at a time.

### Option 1: Match Fleet

- **Option ID:** `arkship_weapon_preference_fleet`

Description (not shown on the interactive page):

Arkships will follow the Weapon Preference Policy.

No modifiers listed.

#### AI weight of Match Fleet

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`

### Option 2: Energy Weapons

- **Option ID:** `arkship_weapon_preference_energy`

Description (not shown on the interactive page):

Arkships will favor point-defense systems. Military $arkship_cap_plural$ will favor energy weapons for their \['concept_military_arkship_weapons'\].

No modifiers listed.

#### AI weight of Energy Weapons

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **More likely (x10)** if Country flag *"preferred_starbase_weapon_energy"* is set

### Option 3: Kinetic Weapons

- **Option ID:** `arkship_weapon_preference_kinetic`

Description (not shown on the interactive page):

Arkships will favor flak batteries. Military $arkship_cap_plural$ will favor kinetic weapons for their \['concept_military_arkship_weapons'\].

No modifiers listed.

#### AI weight of Kinetic Weapons

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **More likely (x10)** if Country flag *"preferred_starbase_weapon_kinetic"* is set

## Set flags

- preferred_starbase_weapon_energy
- preferred_starbase_weapon_kinetic

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
