# Defense Preferences (Waystations)

- **Type:** Policy
- **ID:** `waystation_defense_preference`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=waystation_defense_preference](https://www.stnewhorizons.org/governments.html?tab=policies&select=waystation_defense_preference)

## Properties

- **Options:** 3
- **File:** `06_policies_fleets_and_starbases.txt`
- **Name key:** `policy_waystation_defense_preference`

## Description

Direct Waystations toward a preferred defense category. Changing policies in this category will force an update of all auto-designed ships and starbases.

(Text from localisation key `policy_waystation_defense_preference_desc`; the interactive page looks up `waystation_defense_preference_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Country type is **Fail text**
- Is player-controlled
- Is Nomadic: **yes**

## Options (3)

Exactly one option of a policy is active at a time.

### Option 1: Shield Priority

- **Option ID:** `waystation_shields_preference`

Description (not shown on the interactive page):

Waystations will prioritize shield generators. Note: $starbase_waystation_1_plural$ will avoid equipping shields in systems with Shield Nullification.

No modifiers listed.

#### AI weight of Shield Priority

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **More likely (x10)** if Country flag *"preferred_starbase_defense_shields"* is set

### Option 2: Balanced Defenses

- **Option ID:** `waystation_balanced_defenses`

Description (not shown on the interactive page):

Waystations will use an even mix of shields and armor. Note: $starbase_waystation_1_plural$ will avoid equipping shields in systems with Shield Nullification.

No modifiers listed.

#### AI weight of Balanced Defenses

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 2`

### Option 3: Armor Priority

- **Option ID:** `waystation_armor_preference`

Description (not shown on the interactive page):

Waystations will prioritize armor plating.

No modifiers listed.

#### AI weight of Armor Priority

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **More likely (x10)** if Country flag *"preferred_starbase_defense_armor"* is set

## Set flags

- preferred_starbase_defense_armor
- preferred_starbase_defense_shields

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
