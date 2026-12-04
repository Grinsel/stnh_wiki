# Land Appropriation

- **Type:** Policy
- **ID:** `appropriation`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=appropriation](https://www.stnewhorizons.org/governments.html?tab=policies&select=appropriation)

## Properties

- **Options:** 2
- **File:** `00_policies.txt`
- **Name key:** `policy_appropriation`

## Description

This policy controls whether or not newly acquired planets should have some of their land appropriated from non-citizen species.

(Text from localisation key `policy_appropriation_desc`; the interactive page looks up `appropriation_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- **Not:** Has **Gestalt Consciousness** ethic
- Is not an Assimilator

## Options (2)

Exactly one option of a policy is active at a time.

### Option 1: Prohibited

- **Option ID:** `appropriation_not_allowed`
- **Policy flags:** `appropriation_not_allowed`

Description (not shown on the interactive page):

The land that our empire controls belongs to all of its inhabitants. Conquered planets will have their populations preserved as-is.

No modifiers listed.

#### AI weight of Prohibited

How strongly the AI prefers this option (not shown on the interactive page):

- **More likely (x10)** if Has Ai Personality Behaviour: Multispecies

### Option 2: Allowed

- **Option ID:** `appropriation_allowed`
- **Policy flags:** `appropriation_allowed`

Description (not shown on the interactive page):

The land that the lesser species are not properly utilizing can be put to greater use by their betters. Colonies conquered from non-citizen species will have up to 500 Pops displaced and replaced with citizens from our other colonies.

No modifiers listed.

#### AI weight of Allowed

How strongly the AI prefers this option (not shown on the interactive page):

- **More likely (x10)** if
  - **Not:** Has Ai Personality Behaviour: Multispecies

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
