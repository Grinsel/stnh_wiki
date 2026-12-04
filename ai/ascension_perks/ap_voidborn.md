# Fleet Maneuvers

- **Type:** Ascension perk
- **ID:** `ap_voidborn`
- **Listed in:** [Ascension perks](https://www.stnewhorizons.org/ai/ascension_perks/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=perks&select=ap_voidborn](https://www.stnewhorizons.org/governments.html?tab=perks&select=ap_voidborn)

## Properties

- **File:** `00_ascension_perks.txt`
- **Icon:** `ap_voidborn`

## Description

The Fleet is a way of life for many of our citizens, and vast swathes of our best and brightest serve upon our starships. Grand fleet maneuvers and exercises are practised on a constant basis, allowing our citizens to become used to seeing large armadas of ships travelling together through the stars, acting as one.

## Modifiers

Effects of this perk:

- **Modifier:**
  - +15% Ship Speed
  - +5% Evasion
  - +15% Fire Rate

## Potential

Conditions for this perk to be shown at all (potential):

- **Not:** Has ascension perk **Fleet Maneuvers**

## AI weight

How strongly the AI prefers this perk (not shown on the interactive page):

- `factor = 5`
- **More likely (x2)** if Has **Militarist** ethic
- **More likely (x3)** if Has **Fanatic Militarist** ethic
- **More likely (x2)** if
  - **For any neighboring country where:**
    - Is hostile to The root scope
    - Relative power: \[{"who":"root"},{"value":{"\>=":"equivalent"}}\]

---

[Ascension perks index](https://www.stnewhorizons.org/ai/ascension_perks/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
