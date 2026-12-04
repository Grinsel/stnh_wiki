# Debris

- **Type:** Policy
- **ID:** `debris`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=debris](https://www.stnewhorizons.org/governments.html?tab=policies&select=debris)

## Properties

- **Options:** 3
- **File:** `00_policies.txt`
- **Name key:** `policy_debris`

## Description

We can decide whether we should research or scavenge the fleets of fallen enemies.

(Text from localisation key `policy_debris_desc`; the interactive page looks up `debris_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Has Encountered Other Species: **yes**
- Country type is **Fail text** OR Country type is **Unaffected Race** OR Country flag *"stnh_sleeping_giant"* is set

## Options (3)

Exactly one option of a policy is active at a time.

### Option 1: Research Debris

- **Option ID:** `research_debris`
- **Policy flags:** `research_debris`

Description (not shown on the interactive page):

We will research our enemies' technologies from the remains of their ships.

No modifiers listed.

#### Potential of Research Debris

Conditions for this option to be available (potential; not shown on the interactive page):

- Is Scavenger: **no**

### Option 2: Scavenge Debris

- **Option ID:** `scavenge_debris`
- **Policy flags:** `scavenge_debris`

Description (not shown on the interactive page):

We will scavenge resources from the remains of our enemies' ships.

No modifiers listed.

#### Potential of Scavenge Debris

Conditions for this option to be available (potential; not shown on the interactive page):

- Is Scavenger: **no**

### Option 3: Research & Scavenge Debris

- **Option ID:** `scavenge_and_research_debris`
- **Policy flags:** `scavenge_and_research_debris`

Description (not shown on the interactive page):

As Relentless Scavengers we will strip debris for both research and resources.

No modifiers listed.

#### Potential of Research & Scavenge Debris

Conditions for this option to be available (potential; not shown on the interactive page):

- Is Scavenger: **yes**

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
