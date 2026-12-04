# Orbital Surrender Acceptance

- **Type:** Policy
- **ID:** `orbital_bombardment_accept_surrender`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=orbital_bombardment_accept_surrender](https://www.stnewhorizons.org/governments.html?tab=policies&select=orbital_bombardment_accept_surrender)

## Properties

- **Options:** 2
- **File:** `00_policies.txt`
- **Name key:** `policy_orbital_bombardment_accept_surrender`

## Description

This policy controls whether or not we allow enemy planets to surrender control to our fleets during Orbital Bombardment.

(Text from localisation key `policy_orbital_bombardment_accept_surrender_desc`; the interactive page looks up `orbital_bombardment_accept_surrender_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Is not homicidal

## Options (2)

Exactly one option of a policy is active at a time.

### Option 1: Prohibited

- **Option ID:** `orbital_bombardment_surrender_forbidden`
- **Policy flags:** `orbital_bombardment_surrender_forbidden`

Description (not shown on the interactive page):

There will be no surrender, Orbital Bombardment will continue indefinitely. Planetary Control of Enemy Planets will only be gained by invading the planet with Ground Troops.

No modifiers listed.

#### AI weight of Prohibited

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 0

### Option 2: Allowed

- **Option ID:** `orbital_bombardment_surrender_allowed`
- **Policy flags:** `orbital_bombardment_surrender_allowed`

Description (not shown on the interactive page):

Foreign citizens have the right to surrender. We will gain occupation of Enemy Planets from Orbital Bombardment of planets without Defensive Armies if they choose to surrender.

No modifiers listed.

#### Potential of Allowed

Conditions for this option to be available (potential; not shown on the interactive page):

- Is not homicidal

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
