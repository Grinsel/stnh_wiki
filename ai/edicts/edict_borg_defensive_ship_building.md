# Adaptive Fleet Construction

- **Type:** Edict
- **ID:** `edict_borg_defensive_ship_building`
- **Listed in:** [Edicts > Regular edicts](https://www.stnewhorizons.org/ai/edicts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=edicts&select=edict_borg_defensive_ship_building](https://www.stnewhorizons.org/governments.html?tab=edicts&select=edict_borg_defensive_ship_building)

## Properties

- **Duration:** 3600 days
- **Ambition:** No
- **File:** `STH_edicts.txt`
- **Icon:** `edict_type_policy`
- **Name key:** `edict_edict_borg_defensive_ship_building`

## Description

Increases ship construction speed for a short period of time.

(Text from localisation key `edict_edict_borg_defensive_ship_building_desc`; the interactive page looks up `edict_borg_defensive_ship_building_desc` and shows no description for this entry.)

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
  - +60% Shipclass Military Build Speed
  - +25% Shipsize Borg Diamond Build Speed
  - +33% Shipsize Borg Cube Build Speed
  - +25% Shipsize Borg Pyramid Build Speed
  - +25% Shipsize Borg Sphere Build Speed
  - -25% Starbase Upkeep

## Potential

Conditions for this edict to be shown at all (potential):

- Is Borg Empire: **yes**

## AI weight

How strongly the AI prefers this edict (not shown on the interactive page):

- Base priority: 50
- **More likely (x10)** if Is at war

## Mentioned in this entry (1)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Resources (1)

- [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) - in: resources

---

[Edicts index](https://www.stnewhorizons.org/ai/edicts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
