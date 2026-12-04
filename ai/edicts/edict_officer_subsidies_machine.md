# Officer Production Algorithm

- **Type:** Edict
- **ID:** `edict_officer_subsidies_machine`
- **Listed in:** [Edicts > Regular edicts](https://www.stnewhorizons.org/ai/edicts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=edicts&select=edict_officer_subsidies_machine](https://www.stnewhorizons.org/governments.html?tab=edicts&select=edict_officer_subsidies_machine)

## Properties

- **Duration:** -1
- **Ambition:** No
- **File:** `STH_edicts.txt`
- **Icon:** `edict_type_policy`
- **Name key:** `edict_edict_officer_subsidies_machine`

## Description

Activating this subroutine promotes the creaton of more units capable of crewing our vessels.

(Text from localisation key `edict_edict_officer_subsidies_machine_desc`; the interactive page looks up `edict_officer_subsidies_machine_desc` and shows no description for this entry.)

## Prerequisites

Technologies that must be researched before this edict is available:

- [Planetary Unification](https://www.stnewhorizons.org/ai/tech/tech_society_planetary_367.md) (`tech_society_planetary_367`)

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
  - +25% Trained Officers Production

## Potential

Conditions for this edict to be shown at all (potential):

- Is Robot Empire: OR Is a Machine Empire

## AI weight

How strongly the AI prefers this edict (not shown on the interactive page):

- Base priority: 50
- **More likely (x3)** if
  - **Has Monthly Income:**
    - Resource: Trained Officers
    - Value: fewer than 0

## Mentioned in this entry (2)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Resources (2)

- [Trained Officers](https://www.stnewhorizons.org/ai/resources/sr_crew.md) (`sr_crew`) - in: AI weight
- [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) - in: resources

---

[Edicts index](https://www.stnewhorizons.org/ai/edicts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
