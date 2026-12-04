# Leader Enhancement

- **Type:** Policy
- **ID:** `leader_enhancement`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=leader_enhancement](https://www.stnewhorizons.org/governments.html?tab=policies&select=leader_enhancement)

## Properties

- **Options:** 3
- **File:** `00_policies.txt`
- **Name key:** `policy_leader_enhancement`

## Description

The burden of Empire can be crushing, and we need to make a decision on how future leaders may best be prepared to shoulder it.

(Text from localisation key `policy_leader_enhancement_desc`; the interactive page looks up `leader_enhancement_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Has researched **Selected Lineages**

## Options (3)

Exactly one option of a policy is active at a time.

### Option 1: Natural Selection

- **Option ID:** `leader_enhancement_natural_selection`
- **Policy flags:** `leader_enhancement_natural_selection`

Description (not shown on the interactive page):

Let nature take its course - it is in the crucible of experience that genius is forged. Leaders gain no additional bonuses

No modifiers listed.

### Option 2: Selected Lineages

- **Option ID:** `leader_enhancement_selected_lineages`
- **Policy flags:** `leader_enhancement_selected_lineages`

Description (not shown on the interactive page):

Careful reproductive planning should be incentivized, lest we waste valuable genetic legacies. While active our Empire gains:

#### Modifiers of Selected Lineages

Effects while this option is active:

- **Modifier:**
  - +1 Leader Initial Skill
  - +10 Leader Lifespan
  - +50% Leaders Cost

#### AI weight of Selected Lineages

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 2`
- **Blocked** if
  - Has **Egalitarian** ethic OR Has **Fanatic Egalitarian** ethic
  - **None of the following:**
    - Has Valid Ai Personality: **yes**
    - Is AI-controlled
    - Is a Galactic Community member

### Option 3: Capacity Boosters

- **Option ID:** `leader_enhancement_capacity_boosters`
- **Policy flags:** `leader_enhancement_capacity_boosters`

Description (not shown on the interactive page):

We leave nothing to chance, no matter the cost. Through exacting curation of DNA banks do we build the leaders of tomorrow. If active our Empire gains:

#### Modifiers of Capacity Boosters

Effects while this option is active:

- **Modifier:**
  - +2 Leader Initial Skill
  - +20 Leader Lifespan
  - +100% Leaders Cost

#### AI weight of Capacity Boosters

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 3`

## Mentioned in this entry (1)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Technologies (1)

- [Selected Lineages](https://www.stnewhorizons.org/ai/tech/tech_selected_lineages.md) (`tech_selected_lineages`) - in: potential

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
