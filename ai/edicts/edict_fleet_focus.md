# Fleet Focus

- **Type:** Edict
- **ID:** `edict_fleet_focus`
- **Listed in:** [Edicts > Regular edicts](https://www.stnewhorizons.org/ai/edicts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=edicts&select=edict_fleet_focus](https://www.stnewhorizons.org/governments.html?tab=edicts&select=edict_fleet_focus)

## Properties

- **Duration:** -1
- **Ambition:** No
- **File:** `STH_edicts.txt`
- **Icon:** `edict_type_policy`
- **Name key:** `edict_edict_fleet_focus`

## Description

Whether its to explore new worlds or subdue our enemies, this edict puts our fleets wellbeing front and centre.

(Text from localisation key `edict_edict_fleet_focus_desc`; the interactive page looks up `edict_fleet_focus_desc` and shows no description for this entry.)

## Prerequisites

Technologies that must be researched before this edict is available:

- [Combined Arms](https://www.stnewhorizons.org/ai/tech/tech_society_combined_397.md) (`tech_society_combined_397`)

## Resources

Cost and upkeep while active:

- Category: Edicts
- **Upkeep:**
  - +20 Unity
  - Multiplier: Value:Edict Size Effect

Raw resource data: category: `"edicts"`; upkeep: `unity = 20`, `multiplier = "value:edict_size_effect"`.

## Modifiers

Effects while active:

- **Modifier:**
  - +15% Naval Capacity
  - -10% Ship Upkeep

## Potential

Conditions for this edict to be shown at all (potential):

- Is Major Country: **yes**
- **Any one of:**
  - Has Active Tradition: Keep Your Ears Open
  - Has Active Tradition: Us Precious Few
  - Has Active Tradition: Upgraded Drone Alcoves
  - Has Active Tradition: Irrelevant Data Filtration
  - Has Active Tradition: Missionary Corps
  - Has Active Tradition: Dagger of Maqatat
  - Has Active Tradition: Watchers of the Shadows
  - Has Active Tradition: Federation Merchant Association

## AI weight

How strongly the AI prefers this edict (not shown on the interactive page):

- Base priority: 50
- **More likely (x1.5)** if Is Militarist
- **More likely (x4)** if Country flag *"united_federation_of_planets"* is set
- **More likely (x4)** if Country flag *"romulan_star_empire"* is set
- **More likely (x3)** if Country flag *"klingon_empire"* is set
- **More likely (x3)** if Country flag *"gorn_empire"* is set
- **More likely (x3)** if Country flag *"xindi_council"* is set
- **Less likely (x0.75)** if Country flag *"the_dominion"* is set

## Mentioned in this entry (6)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Traditions (5)

- [Dagger of Maqatat](https://www.stnewhorizons.org/ai/traditions/tr_order_2.md) (`tr_order_2`) - in: potential
- [Federation Merchant Association](https://www.stnewhorizons.org/ai/traditions/tr_federation_2.md) (`tr_federation_2`) - in: potential
- [Irrelevant Data Filtration](https://www.stnewhorizons.org/ai/traditions/tr_perfection_2.md) (`tr_perfection_2`) - in: potential
- [Upgraded Drone Alcoves](https://www.stnewhorizons.org/ai/traditions/tr_versatility_borg_2.md) (`tr_versatility_borg_2`) - in: potential
- [Watchers of the Shadows](https://www.stnewhorizons.org/ai/traditions/tr_cunning_2.md) (`tr_cunning_2`) - in: potential

### Resources (1)

- [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) - in: resources

---

[Edicts index](https://www.stnewhorizons.org/ai/edicts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
