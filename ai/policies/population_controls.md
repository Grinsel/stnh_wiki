# Population Controls

- **Type:** Policy
- **ID:** `population_controls`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=population_controls](https://www.stnewhorizons.org/governments.html?tab=policies&select=population_controls)

## Properties

- **Options:** 2
- **File:** `00_policies.txt`
- **Name key:** `policy_population_controls`

## Description

We can decide whether or not selective population controls should be legal in our empire.

(Text from localisation key `policy_population_controls_desc`; the interactive page looks up `population_controls_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- **Not:** Has **Gestalt Consciousness** ethic

## Options (2)

Exactly one option of a policy is active at a time.

### Option 1: Prohibited

- **Option ID:** `population_controls_not_allowed`
- **Policy flags:** `population_controls_not_allowed`

Description (not shown on the interactive page):

To reproduce and propagate their species is the inalienable right of all our citizens. Cannot use non-voluntary Species or Planetary Population Controls Cannot selectively Grow/Decline Species

No modifiers listed.

### Option 2: Allowed

- **Option ID:** `population_controls_allowed`
- **Policy flags:** `population_controls_allowed`

Description (not shown on the interactive page):

Long-term demographics is too important a matter to be left solely in the hands of individual actors. Can use non-voluntary Species and Planetary Population Controls Can selectively Grow/Decline Species

No modifiers listed.

#### AI weight of Allowed

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 10`
- **Blocked** if
  - Has **Egalitarian** ethic OR Has **Fanatic Egalitarian** ethic OR Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic OR Country flag *"the_dominion"* is set
- **Less likely (x0.5)** if Has civic **Tal Shiar**

## Mentioned in this entry (1)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Civics (1)

- [Tal Shiar](https://www.stnewhorizons.org/ai/civics/civic_born_of_order.md) (`civic_born_of_order`) - in: policy options

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
