# Capacity Overload

- **Type:** Edict
- **ID:** `edict_capacity_overload`
- **Listed in:** [Edicts > Regular edicts](https://www.stnewhorizons.org/ai/edicts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=edicts&select=edict_capacity_overload](https://www.stnewhorizons.org/governments.html?tab=edicts&select=edict_capacity_overload)

## Properties

- **Duration:** -1
- **Ambition:** No
- **File:** `STH_edicts.txt`
- **Icon:** `edict_type_time`
- **Name key:** `edict_edict_capacity_overload`

## Description

This Edict allows short-term overloading of energy grids, letting power plants across our empire run at increased capacity.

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
  - +10% Energy Production
  - +10% Technician Production
  - +0.25 Planet Technician Sr Deuterium Upkeep

## AI weight

How strongly the AI prefers this edict (not shown on the interactive page):

- Base priority: 15
- **More likely (x20)** if
  - **Has Monthly Income:**
    - Resource: Energy Credits
    - Value: fewer than 0
- **More likely (x10)** if
  - Is Tng Era: **yes**
  - Years passed: fewer than 5

## Mentioned in this entry (2)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Resources (2)

- [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) - in: AI weight
- [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) - in: resources

---

[Edicts index](https://www.stnewhorizons.org/ai/edicts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
