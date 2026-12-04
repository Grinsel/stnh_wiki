# Defensive Shipbuilding Focus

- **Type:** Edict
- **ID:** `edict_defensive_ship_building`
- **Listed in:** [Edicts > Regular edicts](https://www.stnewhorizons.org/ai/edicts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=edicts&select=edict_defensive_ship_building](https://www.stnewhorizons.org/governments.html?tab=edicts&select=edict_defensive_ship_building)

## Properties

- **Duration:** 3600 days
- **Ambition:** No
- **File:** `STH_edicts.txt`
- **Icon:** `edict_type_policy`
- **Name key:** `edict_edict_defensive_ship_building`

## Description

When defending our empire from an aggressive force all efforts should be put into defending our borders.

(Text from localisation key `edict_edict_defensive_ship_building_desc`; the interactive page looks up `edict_defensive_ship_building_desc` and shows no description for this entry.)

## Resources

Cost and upkeep while active:

- Category: Edicts
- **Cost:**
  - +75 Unity
  - Multiplier: Value:Edict Size Effect
- **Upkeep:**
  - +10 Unity

Raw resource data: category: `"edicts"`; cost: `unity = 75`, `multiplier = "value:edict_size_effect"`; upkeep: `unity = 10`.

## Modifiers

Effects while active:

- **Modifier:**
  - +25% Starbase Defensive War Ship Build Speed
  - +25% Shipclass Military Build Speed
  - +5% Home Territory Fire Rate

## Potential

Conditions for this edict to be shown at all (potential):

- Is at war
- **For any war where:**
  - **Any Defender:**
    - Is the same as The root scope

## AI weight

How strongly the AI prefers this edict (not shown on the interactive page):

- Base priority: 1
- **More likely (x150)** if Is at war

## Mentioned in this entry (1)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Resources (1)

- [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) - in: resources

---

[Edicts index](https://www.stnewhorizons.org/ai/edicts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
