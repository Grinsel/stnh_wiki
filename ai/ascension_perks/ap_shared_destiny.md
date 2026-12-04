# Shared Destiny

- **Type:** Ascension perk
- **ID:** `ap_shared_destiny`
- **Listed in:** [Ascension perks](https://www.stnewhorizons.org/ai/ascension_perks/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=perks&select=ap_shared_destiny](https://www.stnewhorizons.org/governments.html?tab=perks&select=ap_shared_destiny)

## Properties

- **File:** `00_ascension_perks.txt`
- **Icon:** `ap_shared_destiny`

## Description

As we reach for ever greater heights, we must not leave behind those who have loyally served us. The glorious future of our empire was always meant to be a shared destiny.

## Modifiers

Effects of this perk:

- **Modifier:**
  - +5 Envoys
  - -50% Subject Integration Influence Cost
  - +100 Country Subject Trust Cap Add

## Potential

Conditions for this perk to be shown at all (potential):

- **None of these:**
  - Has valid civic: **Fanatic Purifiers**
  - Has valid civic: **Devouring Swarm**
  - Has valid civic: **Inward Perfection**
  - Has valid civic: **Determined Exterminator**
- Is Undine Empire: **no**
- Is not an Assimilator
- Is Undine Empire: **no**
- **Not:** Has ascension perk **Shared Destiny**

## On enabled

Happens when this perk is picked:

- *Your Subjects do not suffer Monthly Loyalty penalties from you having multiple Subjects.*
- ***Behind the scenes:***
  - Trigger event [action.446](https://www.stnewhorizons.org/ai/events/action.446.md)

## AI weight

How strongly the AI prefers this perk (not shown on the interactive page):

- `factor = 5`
- **More likely (x2)** if
  - Subjects: more than 2
- **More likely (x1.5)** if
  - **Count Envoy:**
    - Count: fewer than 3

## Mentioned in this entry (5)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Civics (4)

- [Determined Exterminator](https://www.stnewhorizons.org/ai/civics/civic_machine_terminator.md) (`civic_machine_terminator`) - in: potential
- [Devouring Swarm](https://www.stnewhorizons.org/ai/civics/civic_hive_devouring_swarm.md) (`civic_hive_devouring_swarm`) - in: potential
- [Fanatic Purifiers](https://www.stnewhorizons.org/ai/civics/civic_fanatic_purifiers.md) (`civic_fanatic_purifiers`) - in: potential
- [Inward Perfection](https://www.stnewhorizons.org/ai/civics/civic_inwards_perfection.md) (`civic_inwards_perfection`) - in: potential

### Events (1)

- [`action.446`](https://www.stnewhorizons.org/ai/events/action.446.md) - in: on enabled

---

[Ascension perks index](https://www.stnewhorizons.org/ai/ascension_perks/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
