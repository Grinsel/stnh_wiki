# Interstellar Cultural Exchange

- **Type:** Edict
- **ID:** `edict_diplomatic_grants`
- **Listed in:** [Edicts > Regular edicts](https://www.stnewhorizons.org/ai/edicts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=edicts&select=edict_diplomatic_grants](https://www.stnewhorizons.org/governments.html?tab=edicts&select=edict_diplomatic_grants)

## Properties

- **Duration:** -1
- **Ambition:** No
- **File:** `STH_edicts.txt`
- **Icon:** `edict_type_policy`
- **Name key:** `edict_edict_diplomatic_grants`

## Description

This Edict initiates a diplomatic offensive in a concerted effort to improve the image of our empire.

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
  - +0.5 Country Trust Growth
  - +0.1 Country Trade Attractiveness
  - +10% Diplomatic Weight
  - +50% Improve Relations Speed
  - +50% Harm Relations Speed

## Potential

Conditions for this edict to be shown at all (potential):

- Is not Xenophobe
- Is not an Assimilator
- **Not:** Has **Gestalt Consciousness** ethic
- **Not:** Has valid civic: **Barbaric Despoilers**
- **Not:** Has valid civic: **Barbaric Society**
- Has Comms With Alien Empire: **yes**

## AI weight

How strongly the AI prefers this edict (not shown on the interactive page):

- Base priority: 75
- **More likely (x2)** if Is Pacifist

## Mentioned in this entry (3)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Civics (2)

- [Barbaric Despoilers](https://www.stnewhorizons.org/ai/civics/civic_barbaric_despoilers.md) (`civic_barbaric_despoilers`) - in: potential
- [Barbaric Society](https://www.stnewhorizons.org/ai/civics/civic_barbaric_society.md) (`civic_barbaric_society`) - in: potential

### Resources (1)

- [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) - in: resources

---

[Edicts index](https://www.stnewhorizons.org/ai/edicts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
