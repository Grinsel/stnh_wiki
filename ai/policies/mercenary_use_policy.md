# Mercenary Usage Policy

- **Type:** Policy
- **ID:** `mercenary_use_policy`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=mercenary_use_policy](https://www.stnewhorizons.org/governments.html?tab=policies&select=mercenary_use_policy)

## Properties

- **Options:** 2
- **File:** `STH_policies.txt`
- **Name key:** `policy_mercenary_use_policy`

## Description

This policy defines our usage of mercenary groups to help us in our wars.

(Text from localisation key `policy_mercenary_use_policy_desc`; the interactive page looks up `mercenary_use_policy_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Has adopted tradition **Force of Will Traditions**
- Is not an Assimilator
- Is Undine Empire: **no**

## Options (2)

Exactly one option of a policy is active at a time.

### Option 1: Mercenary Usage Allowed

- **Option ID:** `policy_mercenary_use_yes`
- **Policy flags:** `mercenary_use_yes`

Description (not shown on the interactive page):

We may engage and hire mercenary factions.

No modifiers listed.

#### AI weight of Mercenary Usage Allowed

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 10`
- **More likely (x10)** if
  - **Any one of:**
    - Is Pacifist
    - Is Major Country: **yes**
    - Country flag *"united_earth"* is set
    - Country flag *"federation_founder"* is set
    - Country flag *"united_federation_of_planets"* is set
    - Country flag *"klingon_empire"* is set
    - Is an Earth story empire
    - Is Any Starfleet Empire: **yes**
    - Used Naval Capacity Percent: at least 0.9
- **Blocked** if Can Hire Mercenaries:
- **Less likely (x0.2)** if Is at war

### Option 2: Mercenary Usage Not Allowed

- **Option ID:** `policy_mercenary_use_no`
- **Policy flags:** `mercenary_use_no`

Description (not shown on the interactive page):

We cannot engage and hire mercenary factions.

No modifiers listed.

#### AI weight of Mercenary Usage Not Allowed

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 10`
- **Less likely (x0.5)** if
  - **Any one of:**
    - Is Pacifist
    - Country flag *"significant_power"* is set
    - Country flag *"united_earth"* is set
    - Country flag *"federation_founder"* is set
    - Country flag *"united_federation_of_planets"* is set
    - Country flag *"klingon_empire"* is set
    - Is an Earth story empire
    - Is Any Starfleet Empire: **yes**
    - Used Naval Capacity Percent: more than 0.9
- **+100 priority**

## Mentioned in this entry (1)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Traditions (1)

- [Force of Will Traditions](https://www.stnewhorizons.org/ai/traditions/tr_might_adopt.md) (`tr_might_adopt`) - in: potential

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
