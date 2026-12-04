# Refugees

- **Type:** Policy
- **ID:** `refugees`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=refugees](https://www.stnewhorizons.org/governments.html?tab=policies&select=refugees)

## Properties

- **Options:** 3
- **File:** `00_policies.txt`
- **Name key:** `policy_refugees`

## Description

We can decide whether we should accept or turn away refugees fleeing purges, displacement and persecution in other empires.

(Text from localisation key `policy_refugees_desc`; the interactive page looks up `refugees_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Is a normal country
- **Any one of:**
  - **Not:** Has **Gestalt Consciousness** ethic
  - Has valid civic: **Rogue Servitor**
- Is not an Assimilator

## Options (3)

Exactly one option of a policy is active at a time.

### Option 1: No Refugees

- **Option ID:** `refugees_not_allowed`
- **Policy flags:** `refugees_not_allowed`

Description (not shown on the interactive page):

To open our borders to the dregs of other societies would only serve to undermine the state. Refugees will not arrive from other Empires

No modifiers listed.

### Option 2: Citizen Species Only

- **Option ID:** `refugees_only_citizens`
- **Policy flags:** `refugees_only_citizens`

Description (not shown on the interactive page):

We cannot allow compassion to overpower good sense. Only those who would be worthwhile additions to society should be brought into our borders. Refugees from species with Full Citizenship may arrive from other Empires

No modifiers listed.

#### Potential of Citizen Species Only

Conditions for this option to be available (potential; not shown on the interactive page):

- **Not:** Has **Gestalt Consciousness** ethic

#### AI weight of Citizen Species Only

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 5`

### Option 3: Refugees Welcome

- **Option ID:** `refugees_allowed`
- **Policy flags:** `refugees_allowed`

Description (not shown on the interactive page):

Those fleeing death and persecution at the hands of tyrants will be welcome within our borders. Refugees may arrive from other Empires

No modifiers listed.

#### AI weight of Refugees Welcome

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 10`
- **Blocked** if
  - **None of these:**
    - Has **Xenophile** ethic
    - Has **Fanatic Xenophile** ethic
    - Has valid civic: **Rogue Servitor**
    - **All of:**
      - Has Valid Ai Personality: **yes**
      - **Not:** Has Ai Personality Behaviour: Multispecies

## Mentioned in this entry (1)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Civics (1)

- [Rogue Servitor](https://www.stnewhorizons.org/ai/civics/civic_machine_servitor.md) (`civic_machine_servitor`) - in: policy options, potential

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
