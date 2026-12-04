# Bulwark of Harmony

- **Type:** Tradition
- **ID:** `tr_unyielding_bulwark_of_harmony`
- **Listed in:** [Traditions > Fortification Traditions](https://www.stnewhorizons.org/ai/traditions/groups/fortification-traditions.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=traditions&select=tr_unyielding_bulwark_of_harmony](https://www.stnewhorizons.org/governments.html?tab=traditions&select=tr_unyielding_bulwark_of_harmony)

## Properties

- **Tree:** Fortification Traditions (`unyielding`)
- **Role:** Tradition (`node`)
- **Position:** level 3 of 3
- **File:** `STH_traditions.txt`
- **Icon:** `tradition_unyielding_bulwark_of_harmony`

## Description

While in a defensive war with another empire, Ship Build Speed is increased by +33%. In addition, the Ship Fire Rate is increased by +15% for ships within your borders.

## Modifiers

Effects of this tradition:

- **Modifier:**
  - +33% Starbase Defensive War Ship Build Speed
  - +10% Home Territory Fire Rate

## Requirements

Conditions to adopt this tradition (possible):

- Has adopted tradition **Never Surrender**

## Tradition swaps

Replacement versions of this tradition for empires matching the trigger:

- Name: Bulwark of Harmony
- **Trigger:**
  - Is a Hive Mind
- `modifier = null`
- Name: Bulwark of Harmony
- **Trigger:**
  - Is a Machine Empire
- `modifier = null`

## Tradition tree: Fortification Traditions

Unlocks after (arrows into this tradition):

- [Never Surrender](https://www.stnewhorizons.org/ai/traditions/tr_unyielding_never_surrender.md) (`tr_unyielding_never_surrender`)

The whole tree:

- Adoption bonus: [Fortification Traditions](https://www.stnewhorizons.org/ai/traditions/tr_unyielding_adopt.md) (`tr_unyielding_adopt`)
- Level 1: [Resistance is Frugal](https://www.stnewhorizons.org/ai/traditions/tr_unyielding_resistance_is_frugal.md) (`tr_unyielding_resistance_is_frugal`)
- Level 1: [Defensive Zeal](https://www.stnewhorizons.org/ai/traditions/tr_unyielding_defensive_zeal.md) (`tr_unyielding_defensive_zeal`)
- Level 2: [Never Surrender](https://www.stnewhorizons.org/ai/traditions/tr_unyielding_never_surrender.md) (`tr_unyielding_never_surrender`) - after Resistance is Frugal
- Level 2: [Fortress Doctrine](https://www.stnewhorizons.org/ai/traditions/tr_unyielding_fortress_doctrine.md) (`tr_unyielding_fortress_doctrine`) - after Defensive Zeal
- Level 3: [Bulwark of Harmony](https://www.stnewhorizons.org/ai/traditions/tr_unyielding_bulwark_of_harmony.md) (`tr_unyielding_bulwark_of_harmony`) - after Never Surrender
- Completion bonus: [Fortification Traditions Finished](https://www.stnewhorizons.org/ai/traditions/tr_unyielding_finish.md) (`tr_unyielding_finish`)

## AI weight

How strongly the AI prefers this tradition (not shown on the interactive page):

- `factor = 5000`
- **More likely (x3)** if
  - **For any neighboring country where:**
    - **Opinion Level:**
      - Who: Prev
      - Level: at most poor
    - Relative power: \[{"who":"prev"},{"value":{"\>=":"superior"}}\]

## Mentioned in this entry (1)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Traditions (1)

- [Never Surrender](https://www.stnewhorizons.org/ai/traditions/tr_unyielding_never_surrender.md) (`tr_unyielding_never_surrender`) - in: requirements

---

[Traditions index](https://www.stnewhorizons.org/ai/traditions/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
