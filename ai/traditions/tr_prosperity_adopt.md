# Prosperity Traditions

- **Type:** Tradition
- **ID:** `tr_prosperity_adopt`
- **Listed in:** [Traditions > Prosperity Traditions](https://www.stnewhorizons.org/ai/traditions/groups/prosperity-traditions.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=traditions&select=tr_prosperity_adopt](https://www.stnewhorizons.org/governments.html?tab=traditions&select=tr_prosperity_adopt)

## Properties

- **Tree:** Prosperity Traditions (`prosperity`)
- **Role:** Adoption bonus (`adopt`)
- **Position:** adoption bonus
- **File:** `STH_traditions.txt`
- **Icon:** `tradition_icon_prosperity`

## Description

Adopting the first stage of the Prosperity tradition tree reduces the Ship Build Cost by -10%.

## Modifiers

Effects of this tradition:

- **Modifier:**
  - -10% Shipyard Build Cost

## Tradition swaps

Replacement versions of this tradition for empires matching the trigger:

- Name: Strength Traditions
- **Trigger:**
  - Is Undine Empire: AND Militarist Country Traditions:
- **Modifier:**
  - **Modifier:**
    - +0.2 Army Morale
- Name: Strength Traditions
- **Trigger:**
  - Is Undine Empire: **yes**
- **Modifier:**
  - **Modifier:**
    - +15% Army Damage
- Name: Prosperity Traditions
- **Trigger:**
  - Has authority type **Machine Intelligence**
- **Modifier:**
  - **Modifier:**
    - -15% Shipyard Build Cost

## Tradition tree: Prosperity Traditions

The whole tree:

- Adoption bonus: [Prosperity Traditions](https://www.stnewhorizons.org/ai/traditions/tr_prosperity_adopt.md) (`tr_prosperity_adopt`)
- Level 1: [Standard Construction Templates](https://www.stnewhorizons.org/ai/traditions/tr_prosperity_sct.md) (`tr_prosperity_sct`)
- Level 1: [All That Glitters](https://www.stnewhorizons.org/ai/traditions/tr_prosperity_administrative_operations.md) (`tr_prosperity_administrative_operations`)
- Level 2: [Trans-Stellar Corporations](https://www.stnewhorizons.org/ai/traditions/tr_prosperity_interstellar_franchising.md) (`tr_prosperity_interstellar_franchising`) - after Standard Construction Templates
- Level 2: [A Newer Deal](https://www.stnewhorizons.org/ai/traditions/tr_prosperity_public_works.md) (`tr_prosperity_public_works`) - after All That Glitters
- Level 2: [The Pursuit of Profit](https://www.stnewhorizons.org/ai/traditions/tr_prosperity_pursuit_of_profit.md) (`tr_prosperity_pursuit_of_profit`) - after All That Glitters
- Completion bonus: [Prosperity Traditions Finished](https://www.stnewhorizons.org/ai/traditions/tr_prosperity_finish.md) (`tr_prosperity_finish`)

## AI weight

How strongly the AI prefers this tradition (not shown on the interactive page):

- `factor = 10`
- **More likely (x2)** if Has **Materialist** ethic
- **More likely (x3)** if Has **Fanatic Materialist** ethic

## Mentioned in this entry (2)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Authorities (1)

- [Machine Intelligence](https://www.stnewhorizons.org/ai/authorities/auth_machine_intelligence.md) (`auth_machine_intelligence`) - in: tradition swaps

### Traditions (1)

- [Strength Traditions](https://www.stnewhorizons.org/ai/traditions/tr_strength_adopt.md) (`tr_strength_adopt`) - in: tradition swaps

---

[Traditions index](https://www.stnewhorizons.org/ai/traditions/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
