# Mass Assimilation Drive

- **Type:** Edict
- **ID:** `edict_borg_mass_assimilation`
- **Listed in:** [Edicts > Regular edicts](https://www.stnewhorizons.org/ai/edicts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=edicts&select=edict_borg_mass_assimilation](https://www.stnewhorizons.org/governments.html?tab=edicts&select=edict_borg_mass_assimilation)

## Properties

- **Duration:** 3600 days
- **Ambition:** No
- **File:** `STH_edicts.txt`
- **Icon:** `edict_type_policy`
- **Name key:** `edict_edict_borg_mass_assimilation`

## Description

Reduces passive Unity production to enable assimilation of additional pops per month.

(Text from localisation key `edict_edict_borg_mass_assimilation_desc`; the interactive page looks up `edict_borg_mass_assimilation_desc` and shows no description for this entry.)

## Prerequisites

Technologies that must be researched before this edict is available:

- [Optimisation Protocols](https://www.stnewhorizons.org/ai/tech/tech_society_12345.md) (`tech_society_12345`)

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
  - -25% Unity Production
  - +50% Consumer Goods Production
  - +10% Naval Capacity
  - +50 Planet Pops Monthly Assimilation

## Potential

Conditions for this edict to be shown at all (potential):

- Is an Assimilator empire

## AI weight

How strongly the AI prefers this edict (not shown on the interactive page):

- Base priority: 1
- **More likely (x1000)** if
  - **All of:**
    - Is an Assimilator empire
    - **Count Owned Pop Amount:**
      - **Where:**
        - Is Assimilated Species: **no**
      - Count: more than 4000

## Mentioned in this entry (1)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Resources (1)

- [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) - in: resources

---

[Edicts index](https://www.stnewhorizons.org/ai/edicts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
