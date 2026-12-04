# Orbital Bombardment

- **Type:** Policy
- **ID:** `orbital_bombardment`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=orbital_bombardment](https://www.stnewhorizons.org/governments.html?tab=policies&select=orbital_bombardment)

## Properties

- **Options:** 4
- **File:** `00_policies.txt`
- **Name key:** `policy_orbital_bombardment`

## Description

Orbital Bombardment allows us to destroy armies on a planet from space. More punitive orbital bombardment stances can also destroy buildings and kill population.

(Text from localisation key `policy_orbital_bombardment_desc`; the interactive page looks up `orbital_bombardment_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Is a normal country
- Is not an Assimilator

## Options (4)

Exactly one option of a policy is active at a time.

### Option 1: Precision Orbital Strikes

- **Option ID:** `orbital_bombardment_selective`
- **Policy flags:** `orbital_bombardment_selective`

Description (not shown on the interactive page):

Allows only the bombardment of identified military targets, while keeping civilian casualties to a minimum. Can only use the Selective orbital bombardment stance.

No modifiers listed.

#### AI weight of Precision Orbital Strikes

How strongly the AI prefers this option (not shown on the interactive page):

- **Blocked** if
  - **None of these:**
    - Has **Pacifist** ethic
    - Has **Fanatic Pacifist** ethic

### Option 2: Widespread Bombardment

- **Option ID:** `orbital_bombardment_indiscriminate`
- **Policy flags:** `orbital_bombardment_indiscriminate`

Description (not shown on the interactive page):

Allows widespread use of orbital weaponry, with little regards to the civilian infrastructure or the local eco-system. Allows the Indiscriminate orbital bombardment stance.

No modifiers listed.

### Option 3: Full-Scale Bombardment

- **Option ID:** `orbital_bombardment_armageddon`
- **Policy flags:** `orbital_bombardment_armageddon`

Description (not shown on the interactive page):

Allows the full use of all orbital weaponry, with no regards to life on the planet itself. Utter annihilation is the goal. Allows the Indiscriminate and Full-Scale Bombardment orbital bombardment stances. Eventually additional, technologically advanced bombardment stances can also be unlocked - those will also require the Full-Scale Bombardment policy.

No modifiers listed.

### Option 4: Devastation

- **Option ID:** `orbital_bombardment_devastation`
- **Policy flags:** `orbital_bombardment_devastation`

Description (not shown on the interactive page):

Allows the full use of all orbital weaponry, with the express aim of devastating the landscape. Allows 'Devastation' orbital bombardment stance.

No modifiers listed.

#### Potential of Devastation

Conditions for this option to be available (potential; not shown on the interactive page):

- Has valid civic: **Scorched World Heralds** OR Has valid civic: **Search for Perfection**

#### AI weight of Devastation

How strongly the AI prefers this option (not shown on the interactive page):

- **More likely (x10)** if
  - Has valid civic: **Scorched World Heralds** OR Has valid civic: **Search for Perfection**
- **More likely (x10)** if Has ascension perk **The Weak will Perish**

## Mentioned in this entry (3)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Civics (2)

- [Scorched World Heralds](https://www.stnewhorizons.org/ai/civics/civic_scorched_earth.md) (`civic_scorched_earth`) - in: policy options
- [Search for Perfection](https://www.stnewhorizons.org/ai/civics/civic_perfect_memory.md) (`civic_perfect_memory`) - in: policy options

### Ascension perks (1)

- [The Weak will Perish](https://www.stnewhorizons.org/ai/ascension_perks/ap_become_the_crisis.md) (`ap_become_the_crisis`) - in: policy options

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
