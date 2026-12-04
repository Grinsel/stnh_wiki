# Fleet Conscription

- **Type:** Edict
- **ID:** `edict_conscription_campaign`
- **Listed in:** [Edicts > Regular edicts](https://www.stnewhorizons.org/ai/edicts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=edicts&select=edict_conscription_campaign](https://www.stnewhorizons.org/governments.html?tab=edicts&select=edict_conscription_campaign)

## Properties

- **Duration:** -1
- **Ambition:** No
- **File:** `STH_edicts.txt`
- **Icon:** `edict_type_policy`
- **Name key:** `edict_edict_conscription_campaign`

## Description

Puts into place a national draft where personnel with the skills to become crew members are pressed into active service.

(Text from localisation key `edict_edict_conscription_campaign_desc`; the interactive page looks up `edict_conscription_campaign_desc` and shows no description for this entry.)

## Prerequisites

Technologies that must be researched before this edict is available:

- [Special Forces Training](https://www.stnewhorizons.org/ai/tech/tech_society_special_395.md) (`tech_society_special_395`)

## Resources

Cost and upkeep while active:

- Category: Edicts
- **Upkeep:**
  - +20 Luxuries

Raw resource data: category: `"edicts"`; upkeep: `sr_luxuries = 20`.

## Modifiers

Effects while active:

- **Modifier:**
  - +25% Trained Officers Production

## AI weight

How strongly the AI prefers this edict (not shown on the interactive page):

- Base priority: 50
- **More likely (x3)** if
  - **Has Monthly Income:**
    - Resource: Trained Officers
    - Value: fewer than 1

## Mentioned in this entry (2)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Resources (2)

- [Luxuries](https://www.stnewhorizons.org/ai/resources/sr_luxuries.md) (`sr_luxuries`) - in: resources
- [Trained Officers](https://www.stnewhorizons.org/ai/resources/sr_crew.md) (`sr_crew`) - in: AI weight

---

[Edicts index](https://www.stnewhorizons.org/ai/edicts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
