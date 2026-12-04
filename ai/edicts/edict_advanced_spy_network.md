# For your eyes only

- **Type:** Edict
- **ID:** `edict_advanced_spy_network`
- **Listed in:** [Edicts > Regular edicts](https://www.stnewhorizons.org/ai/edicts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=edicts&select=edict_advanced_spy_network](https://www.stnewhorizons.org/governments.html?tab=edicts&select=edict_advanced_spy_network)

## Properties

- **Duration:** -1
- **Ambition:** No
- **File:** `STH_edicts.txt`
- **Icon:** `edict_type_policy`
- **Name key:** `edict_edict_advanced_spy_network`

## Description

Our espionage departments work tirelessly to give our forces a vital edge on the galactic scene, by giving them the additional resources they crave boosts their potential.

(Text from localisation key `edict_edict_advanced_spy_network_desc`; the interactive page looks up `edict_advanced_spy_network_desc` and shows no description for this entry.)

## Prerequisites

Technologies that must be researched before this edict is available:

- [Decryption Protocols](https://www.stnewhorizons.org/ai/tech/tech_espionage_decrypt_1.md) (`tech_espionage_decrypt_1`)

## Resources

Cost and upkeep while active:

- Category: Edicts
- **Upkeep:**
  - +30 Unity
  - Multiplier: Value:Edict Size Effect

Raw resource data: category: `"edicts"`; upkeep: `unity = 30`, `multiplier = "value:edict_size_effect"`.

## Modifiers

Effects while active:

- **Modifier:**
  - +1 Envoys
  - -3 Espionage Difficulty
  - +10% Espionage Speed
  - +5 Base Intel

## Potential

Conditions for this edict to be shown at all (potential):

- Has Comms With Alien Empire: **yes**
- Has Advanced Espionage: **yes**
- Is not an Assimilator
- Is Undine Empire: **no**

## AI weight

How strongly the AI prefers this edict (not shown on the interactive page):

- Base priority: 75
- **More likely (x6)** if Has Black Ops:
- **More likely (x2)** if
  - Has valid civic: **Police State** OR Has valid civic: **Shadow Council**
- **More likely (x2)** if Has **Authoritarian** ethic
- **More likely (x3)** if Has **Fanatic Authoritarian** ethic
- **Blocked** if Is Egalitarian

## Mentioned in this entry (3)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Civics (2)

- [Police State](https://www.stnewhorizons.org/ai/civics/civic_police_state.md) (`civic_police_state`) - in: AI weight
- [Shadow Council](https://www.stnewhorizons.org/ai/civics/civic_shadow_council.md) (`civic_shadow_council`) - in: AI weight

### Resources (1)

- [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) - in: resources

---

[Edicts index](https://www.stnewhorizons.org/ai/edicts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
