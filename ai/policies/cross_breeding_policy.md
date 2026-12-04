# Cross-Breeding Policy

- **Type:** Policy
- **ID:** `cross_breeding_policy`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=cross_breeding_policy](https://www.stnewhorizons.org/governments.html?tab=policies&select=cross_breeding_policy)

## Properties

- **Options:** 2
- **File:** `STH_policies.txt`
- **Name key:** `policy_cross_breeding_policy`

## Description

This policy defines our empires stance on alien species cross breeding. Imposing restrictions on our population leads to a small amount of pop unhappiness.

(Text from localisation key `policy_cross_breeding_policy_desc`; the interactive page looks up `cross_breeding_policy_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Has researched **Cross-Breeding**
- **None of these:**
  - Is Borg Empire: **no**
  - Is not a Machine Empire

## Options (2)

Exactly one option of a policy is active at a time.

### Option 1: Prohibit Cross-Breeding

- **Option ID:** `crossbreeding_not_allowed`
- **Policy flags:** `policy_crossbreed_no`

Description (not shown on the interactive page):

Different species may not breed with each other, preventing the creation of half-species.

#### Modifiers of Prohibit Cross-Breeding

Effects while this option is active:

- **Modifier:**
  - -0.05 Happiness

### Option 2: No restrictions

- **Option ID:** `crossbreeding_allowed`
- **Policy flags:** `policy_crossbreed_yes`

Description (not shown on the interactive page):

No restrictions imposed by the government on breeding rights.

#### Modifiers of No restrictions

Effects while this option is active:

- **Modifier:**
  - +0.05 Happiness

## Mentioned in this entry (1)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Technologies (1)

- [Cross-Breeding](https://www.stnewhorizons.org/ai/tech/tech_cross_breeding.md) (`tech_cross_breeding`) - in: potential

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
