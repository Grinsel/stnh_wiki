# Fortify the Border

- **Type:** Edict
- **ID:** `fortify_the_border`
- **Listed in:** [Edicts > Regular edicts](https://www.stnewhorizons.org/ai/edicts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=edicts&select=fortify_the_border](https://www.stnewhorizons.org/governments.html?tab=edicts&select=fortify_the_border)

## Properties

- **Duration:** -1
- **Ambition:** No
- **File:** `STH_edicts.txt`
- **Icon:** `edict_type_policy`
- **Name key:** `edict_fortify_the_border`

## Description

Defense of our systems is paramount. This Edict will direct additional resources to these ends.

(Text from localisation key `edict_fortify_the_border_desc`; the interactive page looks up `fortify_the_border_desc` and shows no description for this entry.)

## Resources

Cost and upkeep while active:

- Category: Edicts
- **Upkeep:**
  - +10 Unity
  - Multiplier: Value:Edict Size Effect

Raw resource data: category: `"edicts"`; upkeep: `unity = 10`, `multiplier = "value:edict_size_effect"`.

## Modifiers

Effects while active:

- **Modifier:**
  - +50% Starbase Upgrade Speed
  - +5 Starbase Capacity
  - -5% Starbase Upkeep
  - -10% Starbases Energy Upkeep

## Potential

Conditions for this edict to be shown at all (potential):

- Is Nomadic: **no**

## AI weight

How strongly the AI prefers this edict (not shown on the interactive page):

- Base priority: 50
- **Blocked** if
  - **Not:** Country flag *"has_encountered_other_empire"* is set
- **More likely (x2)** if
  - **For any neighboring country where:**
    - Is hostile to The root scope

## Mentioned in this entry (1)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Resources (1)

- [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) - in: resources

---

[Edicts index](https://www.stnewhorizons.org/ai/edicts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
