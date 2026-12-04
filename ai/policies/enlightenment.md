# Pre-FTL Enlightenment

- **Type:** Policy
- **ID:** `enlightenment`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=enlightenment](https://www.stnewhorizons.org/governments.html?tab=policies&select=enlightenment)

## Properties

- **Options:** 3
- **File:** `00_policies.txt`
- **Name key:** `policy_enlightenment`

## Description

Our technological advances could potentially be shared with more pre-FTL societies, opening up new horizons for them to explore.

(Text from localisation key `policy_enlightenment_desc`; the interactive page looks up `enlightenment_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Has Met Primitives: AND Is not an Assimilator

## Options (3)

Exactly one option of a policy is active at a time.

### Option 1: Prohibited

- **Option ID:** `enlightenment_not_allowed`
- **Policy flags:** `enlightenment_not_allowed`

Description (not shown on the interactive page):

This society is not ready to grasp the wonders we have discovered. Exposing the truth too quickly can entail enormous risks for everyone involved. May Not Enlighten Pre-FTL Civilizations

No modifiers listed.

#### AI weight of Prohibited

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 1

### Option 2: Covert Only

- **Option ID:** `enlightenment_covert_only`
- **Policy flags:** `enlightenment_covert_only`

Description (not shown on the interactive page):

Revealing our existence to pre-FTL civilizations would alter the natural course of their development. We should help them, but without revealing our presence. May Only Enlighten Pre-FTL Civilizations through Espionage

No modifiers listed.

#### AI weight of Covert Only

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 1

### Option 3: Allowed

- **Option ID:** `enlightenment_allowed`
- **Policy flags:** `enlightenment_allowed`

Description (not shown on the interactive page):

By sharing our knowledge, we can actively encourage less advanced societies to take their rightful place in the galactic community. May Enlighten Pre-FTL civilizations through both Espionage and Diplomatic actions

No modifiers listed.

#### AI weight of Allowed

How strongly the AI prefers this option (not shown on the interactive page):

- **More likely (x2)** if Has Valid Ai Personality: AND Has Ai Personality Behaviour: Uplifter
- **Blocked** if
  - Has Valid Ai Personality: **yes**
  - **Not:** Has Ai Personality Behaviour: Uplifter
- **Blocked** if
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
