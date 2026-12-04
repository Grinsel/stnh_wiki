# Early Warnings

- **Type:** Edict
- **ID:** `edict_early_warning`
- **Listed in:** [Edicts > Regular edicts](https://www.stnewhorizons.org/ai/edicts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=edicts&select=edict_early_warning](https://www.stnewhorizons.org/governments.html?tab=edicts&select=edict_early_warning)

## Properties

- **Duration:** -1
- **Ambition:** No
- **File:** `STH_edicts.txt`
- **Icon:** `edict_type_policy`
- **Name key:** `edict_edict_early_warning`

## Description

Sets up small sensor buoys across the system to increase the sensor range of this system to give early warning of enemy fleets.

(Text from localisation key `edict_edict_early_warning_desc`; the interactive page looks up `edict_early_warning_desc` and shows no description for this entry.)

## Prerequisites

Technologies that must be researched before this edict is available:

- [Interstellar Unification](https://www.stnewhorizons.org/ai/tech/tech_society_statecraft_993.md) (`tech_society_statecraft_993`)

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
  - +1 Sensor Range

## AI weight

How strongly the AI prefers this edict (not shown on the interactive page):

- Base priority: 50
- **More likely (x2)** if
  - **For any neighboring country where:**
    - Is hostile to The root scope

## Mentioned in this entry (1)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Resources (1)

- [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) - in: resources

---

[Edicts index](https://www.stnewhorizons.org/ai/edicts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
