# Starbase Expansion

- **Type:** Ascension perk
- **ID:** `ap_galactic_wonders`
- **Listed in:** [Ascension perks](https://www.stnewhorizons.org/ai/ascension_perks/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=perks&select=ap_galactic_wonders](https://www.stnewhorizons.org/governments.html?tab=perks&select=ap_galactic_wonders)

## Properties

- **File:** `00_ascension_perks.txt`
- **Icon:** `ap_galactic_wonders`

## Description

Escaping the gravity well of a world is a costly affair. Operating facilities in zero gravity is much more productive, and as our civilisation continues to move to the stars, as to do our starbases grow.

## Modifiers

Effects of this perk:

- **Modifier:**
  - -15% Starbase Upkeep
  - +25% Starbase Building Build Speed
  - +25% Starbase Module Build Speed
  - +25% Starbase Upgrade Speed
  - +50% Megastructure Build Speed
  - +1 Country Megastructure Build Cap Add

## Potential

Conditions for this perk to be shown at all (potential):

- **Not:** Has ascension perk **Starbase Expansion**

## AI weight

How strongly the AI prefers this perk (not shown on the interactive page):

- `factor = 5`
- **More likely (x2)** if Has civic **Inward Perfection**
- **More likely (x1.5)** if Is Xenophobe
- **More likely (x1.5)** if Is Pacifist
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
