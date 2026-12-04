# Hire External Leaders Policy

- **Type:** Policy
- **ID:** `external_leaders_use_policy`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=external_leaders_use_policy](https://www.stnewhorizons.org/governments.html?tab=policies&select=external_leaders_use_policy)

## Properties

- **Options:** 3
- **File:** `STH_policies.txt`
- **Name key:** `policy_external_leaders_use_policy`

## Description

This policy defines our usage of externally hired leaders.

(Text from localisation key `policy_external_leaders_use_policy_desc`; the interactive page looks up `external_leaders_use_policy_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Is not an Assimilator
- Is Undine Empire: **no**

## Options (3)

Exactly one option of a policy is active at a time.

### Option 1: Allow

- **Option ID:** `policy_external_leaders_yes`
- **Policy flags:** `yes_external_leaders`

Description (not shown on the interactive page):

We may engage and hire external leaders.

No modifiers listed.

#### AI weight of Allow

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **More likely (x3)** if
  - Is Pacifist OR Is Xenophile OR Is Egalitarian OR Country flag *"united_federation_of_planets"* is set
- **Less likely (x0.35)** if Is Xenophobe
- **Less likely (x0.45)** if Is Authoritarian
- **Less likely (x0.6)** if Is Militarist

### Option 2: Prohibited

- **Option ID:** `policy_external_leaders_no`
- **Policy flags:** `no_external_leaders`

Description (not shown on the interactive page):

We may not engage and hire external leaders.

No modifiers listed.

#### AI weight of Prohibited

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **More likely (x2)** if
  - Is Militarist OR Is Xenophobe OR Is Authoritarian
- **More likely (x2.5)** if
  - Is Xenophobe AND Is Authoritarian
- **More likely (x2)** if
  - **Any one of:**
    - Country flag *"ferengi_alliance"* is set
    - Country flag *"the_dominion"* is set
    - Country flag *"cardassian_union"* is set
    - Country flag *"romulan_star_empire"* is set
    - Country flag *"krenim_imperium"* is set
    - Country flag *"hirogen_hunters"* is set
    - Country flag *"kzinti_empire"* is set
    - Country flag *"tzenkethi_coalition"* is set
    - Country flag *"breen_confederacy"* is set
    - Country flag *"tholian_assembly"* is set
- **Less likely (x0.5)** if Is Xenophile
- **Less likely (x0.5)** if Is Egalitarian
- **Less likely (x0.7)** if Is Pacifist

### Option 3: Leaders from the Great Houses

- **Option ID:** `policy_external_leaders_great_houses`
- **Policy flags:** `yes_great_houses_leaders`

Description (not shown on the interactive page):

Allow the Great Houses to provide external leaders

No modifiers listed.

#### AI weight of Leaders from the Great Houses

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **More likely (x1000)** if Country flag *"klingon_empire"* is set

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
