# Defense Preference

- **Type:** Policy
- **ID:** `defense_preference`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=defense_preference](https://www.stnewhorizons.org/governments.html?tab=policies&select=defense_preference)

## Properties

- **Options:** 3
- **File:** `06_policies_fleets_and_starbases.txt`
- **Name key:** `policy_defense_preference`

## Description

Direct automated ship designs and automated research toward shields, armor, or balanced protection. Changing policies in this category will force an update of all auto-designed ships and starbases.

(Text from localisation key `policy_defense_preference_desc`; the interactive page looks up `defense_preference_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Country type is **Fail text**
- Is player-controlled OR Global flag *"game_started"* is set

## Options (3)

Exactly one option of a policy is active at a time.

### Option 1: Shield Priority

- **Option ID:** `shields_preference`

Description (not shown on the interactive page):

Automated ship designs will prioritize shield generators, and automated research will favor shield technologies when they are offered.

No modifiers listed.

#### AI weight of Shield Priority

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **More likely (x10)** if Country flag *"preferred_defense_shields"* is set

### Option 2: Balanced Defenses

- **Option ID:** `balanced_defenses`

Description (not shown on the interactive page):

Automated ship designs will keep an even mix of shields and armor. Automated research will favor technologies that improve hull strength when they are offered.

No modifiers listed.

#### AI weight of Balanced Defenses

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 2`

### Option 3: Armor Priority

- **Option ID:** `armor_preference`

Description (not shown on the interactive page):

Automated ship designs will prioritize armor plating, and automated research will favor armor technologies when they are offered.

No modifiers listed.

#### AI weight of Armor Priority

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **More likely (x10)** if Country flag *"preferred_defense_armor"* is set

## Set flags

- preferred_defense_armor
- preferred_defense_shields

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
