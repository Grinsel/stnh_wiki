# Energy Gathering Protocol Optimisation

- **Type:** Edict
- **ID:** `edict_capacity_overload_borg`
- **Listed in:** [Edicts > Regular edicts](https://www.stnewhorizons.org/ai/edicts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=edicts&select=edict_capacity_overload_borg](https://www.stnewhorizons.org/governments.html?tab=edicts&select=edict_capacity_overload_borg)

## Properties

- **Duration:** -1
- **Ambition:** No
- **File:** `STH_edicts.txt`
- **Icon:** `edict_type_time`
- **Name key:** `edict_edict_capacity_overload_borg`

## Description

Additional processing power will be redirected to power processing and gathering, ensuring optimal energy production.

(Text from localisation key `edict_edict_capacity_overload_borg_desc`; the interactive page looks up `edict_capacity_overload_borg_desc` and shows no description for this entry.)

## Prerequisites

Technologies that must be researched before this edict is available:

- [Optimisation Protocols](https://www.stnewhorizons.org/ai/tech/tech_society_12345.md) (`tech_society_12345`)

## Resources

Cost and upkeep while active:

- Category: Edicts
- **Upkeep:**
  - +30 Deuterium
  - +30 Unity

Raw resource data: category: `"edicts"`; upkeep: `sr_deuterium = 30`, `unity = 30`.

## Modifiers

Effects while active:

- **Modifier:**
  - +25% Energy Production
  - +20% Dilithium Production
  - +20% Tallonian Crystal Production
  - +20% Topaline Production

## AI weight

How strongly the AI prefers this edict (not shown on the interactive page):

- Base priority: 75
- **More likely (x2)** if
  - **Has Monthly Income:**
    - Resource: Energy Credits
    - Value: fewer than 0

## Mentioned in this entry (3)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Resources (3)

- [Deuterium](https://www.stnewhorizons.org/ai/resources/sr_deuterium.md) (`sr_deuterium`) - in: resources
- [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) - in: AI weight
- [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) - in: resources

---

[Edicts index](https://www.stnewhorizons.org/ai/edicts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
