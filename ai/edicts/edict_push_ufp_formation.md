# Form the United Federation of Planets

- **Type:** Edict
- **ID:** `edict_push_ufp_formation`
- **Listed in:** [Edicts > Regular edicts](https://www.stnewhorizons.org/ai/edicts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=edicts&select=edict_push_ufp_formation](https://www.stnewhorizons.org/governments.html?tab=edicts&select=edict_push_ufp_formation)

## Properties

- **Duration:** 180 days
- **Ambition:** No
- **File:** `STH_ufp_form_edicts.txt`
- **Icon:** `edict_type_ufp_form`
- **Name key:** `edict_edict_push_ufp_formation`

## Description

A dream that became a reality and spread throughout the stars.

(Text from localisation key `edict_edict_push_ufp_formation_desc`; the interactive page looks up `edict_push_ufp_formation_desc` and shows no description for this entry.)

## Resources

Cost and upkeep while active:

- Category: Edicts
- **Cost:**
  - +500 Influence
  - +100 Unity

Raw resource data: category: `"edicts"`; cost: `influence = 500`, `unity = 100`.

## Potential

Conditions for this edict to be shown at all (potential):

- Years passed: more than 16
- **Not:** Country flag *"united_federation_of_planets"* is set
- Valid Federation Formation: **yes**
- Country flag *"federation_founder"* is set
- **None of these:**
  - Has **Xenophobe** ethic
  - Has **Fanatic Xenophobe** ethic

## Allow

Conditions to enact it (allow; not shown on the interactive page):

- **If the following is true:**
  - **Not:** Has Edict: Edict Push Ufp Formation
- **Then do:**
  - **Not:** Country flag *"federation_in_progress"* is set
  - **Not:** Country flag *"recent_edict_push_ufp_formation"* is set
  - Has Prefed Crisis In Progress: **no**
- **Otherwise:**
  - *Always*

## AI weight

How strongly the AI prefers this edict (not shown on the interactive page):

- Base priority: 0

## Mentioned in this entry (2)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Resources (2)

- [Influence](https://www.stnewhorizons.org/ai/resources/influence.md) (`influence`) - in: resources
- [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) - in: resources

## Set flags

- recent_edict_push_ufp_formation

---

[Edicts index](https://www.stnewhorizons.org/ai/edicts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
