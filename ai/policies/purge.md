# Purge

- **Type:** Policy
- **ID:** `purge`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=purge](https://www.stnewhorizons.org/governments.html?tab=policies&select=purge)

## Properties

- **Options:** 3
- **File:** `00_policies.txt`
- **Name key:** `policy_purge`

## Description

Purged Pops are unable to work and will ultimately perish, but the process will enrage them as well as any sympathetic Pops.

(Text from localisation key `policy_purge_desc`; the interactive page looks up `purge_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- **Not:** Has **Gestalt Consciousness** ethic

## Options (3)

Exactly one option of a policy is active at a time.

### Option 1: Prohibited

- **Option ID:** `purge_not_allowed`
- **Policy flags:** `purge_not_allowed`

Description (not shown on the interactive page):

The Purge is an atrocity and should always be treated as such. Can not Purge Pops

No modifiers listed.

### Option 2: Displacement Only

- **Option ID:** `purge_displacement_only`
- **Policy flags:** `purge_displacement_only`

Description (not shown on the interactive page):

It is not our responsibility to see to the needs of those who would undermine the foundations of our society. Let them find their homes outside our borders. Can Displace Pops

No modifiers listed.

#### AI weight of Displacement Only

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 5`
- **Blocked** if Has Valid Ai Personality: AND Has Ai Personality Behaviour: Multispecies

### Option 3: Allowed

- **Option ID:** `purge_allowed`
- **Policy flags:** `purge_allowed`

Description (not shown on the interactive page):

The troublesome and corrupt elements within our Empire must be cleansed, lest their rot take root in us all. Can Purge and Displace Pops

No modifiers listed.

#### AI weight of Allowed

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 10`
- **More likely (x50)** if Has **Gestalt Consciousness** ethic
- **Blocked** if
  - Has **Pacifist** ethic OR Has **Fanatic Pacifist** ethic
- **Blocked** if
  - Has Valid Ai Personality: **yes**
  - **Not:** Has Ai Personality Behaviour: Purger

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
