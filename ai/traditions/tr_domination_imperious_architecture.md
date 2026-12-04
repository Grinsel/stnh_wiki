# Imperious Architecture

- **Type:** Tradition
- **ID:** `tr_domination_imperious_architecture`
- **Listed in:** [Traditions > Domination Traditions](https://www.stnewhorizons.org/ai/traditions/groups/domination-traditions.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=traditions&select=tr_domination_imperious_architecture](https://www.stnewhorizons.org/governments.html?tab=traditions&select=tr_domination_imperious_architecture)

## Properties

- **Tree:** Domination Traditions (`domination`)
- **Role:** Tradition (`node`)
- **Position:** level 2 of 2
- **File:** `STH_traditions.txt`
- **Icon:** `tradition_domination_imperious_architecture`

## Description

Capital Buildings provide Housing and \[politician.GetIcon\] \[politician.GetName\] Jobs scaling with Tier.

## Modifiers

Effects of this tradition:

- **Modifier:**
  - +50 Country Subject Trust Cap Add
  - +20 Country Subject Acceptance Add
  - -10% Subject Power Penalty

## Requirements

Conditions to adopt this tradition (possible):

- Has adopted tradition **Colonial Viceroys**

## Tradition swaps

Replacement versions of this tradition for empires matching the trigger:

- Name: Dominating Structures
- **Trigger:**
  - Is Undine Empire: **yes**
- **Modifier:**
  - **Modifier:**
    - -15% Districts Upkeep
    - -15% Districts Cost
- Name: Benevolence Emulation
- **Trigger:**
  - Has authority type **Machine Intelligence**
- **Modifier:**
  - **Modifier:**
    - +50 Country Subject Trust Cap Add
    - +20 Country Subject Acceptance Add
    - -10% Subject Power Penalty
- Name: Watchers of the Shadows
- **Trigger:**
  - Country flag *"romulan_star_empire"* is set
- **Modifier:**
  - **Modifier:**
    - -50% Resettlement Cost
    - +50% Defense Army Damage

## Tradition tree: Domination Traditions

Unlocks after (arrows into this tradition):

- [Colonial Viceroys](https://www.stnewhorizons.org/ai/traditions/tr_domination_colonial_viceroys.md) (`tr_domination_colonial_viceroys`)

The whole tree:

- Adoption bonus: [Domination Traditions](https://www.stnewhorizons.org/ai/traditions/tr_domination_adopt.md) (`tr_domination_adopt`)
- Level 1: [Colonial Viceroys](https://www.stnewhorizons.org/ai/traditions/tr_domination_colonial_viceroys.md) (`tr_domination_colonial_viceroys`)
- Level 1: [Privy Council](https://www.stnewhorizons.org/ai/traditions/tr_domination_grand_council.md) (`tr_domination_grand_council`)
- Level 2: [Imperious Architecture](https://www.stnewhorizons.org/ai/traditions/tr_domination_imperious_architecture.md) (`tr_domination_imperious_architecture`) - after Colonial Viceroys
- Level 2: [Vassal Acculturation](https://www.stnewhorizons.org/ai/traditions/tr_domination_judgment_corps.md) (`tr_domination_judgment_corps`) - after Privy Council
- Level 2: [Workplace Motivators](https://www.stnewhorizons.org/ai/traditions/tr_domination_workplace_motivators.md) (`tr_domination_workplace_motivators`) - after Privy Council
- Completion bonus: [Domination Traditions Finished](https://www.stnewhorizons.org/ai/traditions/tr_domination_finish.md) (`tr_domination_finish`)

## AI weight

How strongly the AI prefers this tradition (not shown on the interactive page):

- `factor = 1000`

## Mentioned in this entry (3)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Authorities (1)

- [Machine Intelligence](https://www.stnewhorizons.org/ai/authorities/auth_machine_intelligence.md) (`auth_machine_intelligence`) - in: tradition swaps

### Traditions (2)

- [Colonial Viceroys](https://www.stnewhorizons.org/ai/traditions/tr_domination_colonial_viceroys.md) (`tr_domination_colonial_viceroys`) - in: requirements
- [Watchers of the Shadows](https://www.stnewhorizons.org/ai/traditions/tr_cunning_2.md) (`tr_cunning_2`) - in: tradition swaps

---

[Traditions index](https://www.stnewhorizons.org/ai/traditions/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
