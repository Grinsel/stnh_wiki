# Import Policy

- **Type:** Policy
- **ID:** `economic_policy`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=economic_policy](https://www.stnewhorizons.org/governments.html?tab=policies&select=economic_policy)

## Properties

- **Options:** 3
- **File:** `00_policies.txt`
- **Name key:** `policy_economic_policy`

## Description

This policy dictates the goods and services the empire is most in need, and that will be imported at great expense from foreign sources via starports. Changing the import policy will change the output of starports across the empire.

(Text from localisation key `policy_economic_policy_desc`; the interactive page looks up `economic_policy_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Country flag *"economic_policy_unlocked"* is set
- Has researched **Planetary Economic Forum**
- **Not:** Has **Gestalt Consciousness** ethic
- Is not an Assimilator

## Options (3)

Exactly one option of a policy is active at a time.

### Option 1: Civilian Economy

- **Option ID:** `economic_policy_civilian`

Description (not shown on the interactive page):

The needs of the populace must become before the business of war. Economic might, not military prowess, is what our empire will be founded on.

#### Modifiers of Civilian Economy

Effects while this option is active:

- **Modifier:**
  - +15% Consumer Goods from Jobs
  - -25% Alloys from Jobs

#### AI weight of Civilian Economy

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 0`

### Option 2: Mixed Economy

- **Option ID:** `economic_policy_balanced`

Description (not shown on the interactive page):

To commit ourselves fully to either war or peace is to restrict ourselves to a narrow view. We must be ready for whatever the future may hold. No bonuses or penalties to resource production.

No modifiers listed.

#### AI weight of Mixed Economy

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **More likely (x10)** if Has Valid Ai Personality: AND Is AI-controlled AND Is a Galactic Community member

### Option 3: Militarized Economy

- **Option ID:** `economic_policy_military`
- **Policy flags:** `economic_policy_military`

Description (not shown on the interactive page):

To neglect our defense is to neglect our survival. Trinkets and baubles are scarce comfort when the enemy is battering down the gates.

#### Modifiers of Militarized Economy

Effects while this option is active:

- **Modifier:**
  - -25% Consumer Goods from Jobs
  - +15% Alloys from Jobs

#### AI weight of Militarized Economy

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 2`
- **Blocked** if Is not Authoritarian

## Mentioned in this entry (1)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Technologies (1)

- [Planetary Economic Forum](https://www.stnewhorizons.org/ai/tech/tech_society_12457.md) (`tech_society_12457`) - in: potential

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
