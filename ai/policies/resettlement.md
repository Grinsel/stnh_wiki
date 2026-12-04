# Resettlement

- **Type:** Policy
- **ID:** `resettlement`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=resettlement](https://www.stnewhorizons.org/governments.html?tab=policies&select=resettlement)

## Properties

- **Options:** 2
- **File:** `00_policies.txt`
- **Name key:** `policy_resettlement`

## Description

This policy controls whether or not we are allowed to forcibly relocate Pops between planets.

(Text from localisation key `policy_resettlement_desc`; the interactive page looks up `resettlement_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- **Not:** Has **Gestalt Consciousness** ethic

## Options (2)

Exactly one option of a policy is active at a time.

### Option 1: Prohibited

- **Option ID:** `resettlement_not_allowed`
- **Policy flags:** `resettlement_not_allowed`

Description (not shown on the interactive page):

Free pops cannot be forcibly resettled between planets.

No modifiers listed.

### Option 2: Allowed

- **Option ID:** `resettlement_allowed`
- **Policy flags:** `resettlement_allowed`

Description (not shown on the interactive page):

Pops can be forcibly resettled between planets.

No modifiers listed.

#### AI weight of Allowed

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 10`
- **Blocked** if
  - Has **Egalitarian** ethic OR Has **Fanatic Egalitarian** ethic

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
