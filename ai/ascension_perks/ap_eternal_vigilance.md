# Eternal Vigilance

- **Type:** Ascension perk
- **ID:** `ap_eternal_vigilance`
- **Listed in:** [Ascension perks](https://www.stnewhorizons.org/ai/ascension_perks/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=perks&select=ap_eternal_vigilance](https://www.stnewhorizons.org/governments.html?tab=perks&select=ap_eternal_vigilance)

## Properties

- **File:** `00_ascension_perks.txt`
- **Icon:** `ap_eternal_vigilance`

## Description

To display weakness is to invite attack. The price of invading our space must be so high that as few as possible are prepared to meet it.

## Modifiers

Effects of this perk:

- **Modifier:**
  - +25% Starbase Damage
  - +25% Starbase Hull
  - +25% Military Station Damage
  - +5 Defense Platform Capacity

## Potential

Conditions for this perk to be shown at all (potential):

- **Not:** Has ascension perk **Eternal Vigilance**

## AI weight

How strongly the AI prefers this perk (not shown on the interactive page):

- `factor = 5`
- **More likely (x2)** if Has civic **Inward Perfection**
- **More likely (x1.5)** if Is Xenophobe
- **More likely (x2)** if
  - **For any neighboring country where:**
    - Is hostile to The root scope
    - Relative power: \[{"who":"root"},{"value":{"\>=":"equivalent"}}\]

## Mentioned in this entry (1)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Civics (1)

- [Inward Perfection](https://www.stnewhorizons.org/ai/civics/civic_inwards_perfection.md) (`civic_inwards_perfection`) - in: AI weight

---

[Ascension perks index](https://www.stnewhorizons.org/ai/ascension_perks/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
