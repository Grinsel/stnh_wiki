# Diplomacy Traditions

- **Type:** Tradition
- **ID:** `tr_diplomacy_adopt`
- **Listed in:** [Traditions > Diplomacy Traditions](https://www.stnewhorizons.org/ai/traditions/groups/diplomacy-traditions.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=traditions&select=tr_diplomacy_adopt](https://www.stnewhorizons.org/governments.html?tab=traditions&select=tr_diplomacy_adopt)

## Properties

- **Tree:** Diplomacy Traditions (`diplomacy`)
- **Role:** Adoption bonus (`adopt`)
- **Position:** adoption bonus
- **File:** `STH_traditions.txt`
- **Icon:** `tradition_icon_diplomacy`

## Description

Increase our Pop Growth from Immigration by +5% and reduce our Diplomatic Agreement Upkeep by -50%.

## Modifiers

Effects of this tradition:

- **Modifier:**
  - +5% Immigration Pull
  - -50% Diplomacy Upkeep

## Tradition swaps

Replacement versions of this tradition for empires matching the trigger:

- Name: Purity Traditions
- **Trigger:**
  - Xenophobe Country Traditions: **yes**
- **Modifier:**
  - **Modifier:**
    - +25% Building Build Speed
    - -15% Buildings Upkeep
- Name: Binary Traditions
- **Trigger:**
  - Has authority type **Machine Intelligence**
- **Modifier:**
  - **Modifier:**
    - -10% Pop Assemblers Upkeep
- Name: Tr Greed Adopt
- **Trigger:**
  - Country flag *"ferengi_alliance"* is set
- **Modifier:**
  - **Modifier:**
    - -33% Diplomacy Influence Upkeep

## Tradition tree: Diplomacy Traditions

The whole tree:

- Adoption bonus: [Diplomacy Traditions](https://www.stnewhorizons.org/ai/traditions/tr_diplomacy_adopt.md) (`tr_diplomacy_adopt`)
- Level 1: [Trade Agreements](https://www.stnewhorizons.org/ai/traditions/tr_diplomacy_open_markets.md) (`tr_diplomacy_open_markets`)
- Level 1: [Bureau of Interplanetary Treaties](https://www.stnewhorizons.org/ai/traditions/tr_diplomacy_the_federation.md) (`tr_diplomacy_the_federation`)
- Level 2: [Secure Shipping](https://www.stnewhorizons.org/ai/traditions/tr_diplomacy_secure_shipping.md) (`tr_diplomacy_secure_shipping`) - after Trade Agreements
- Level 2: [Entente Coordination](https://www.stnewhorizons.org/ai/traditions/tr_diplomacy_entente_coordination.md) (`tr_diplomacy_entente_coordination`) - after Bureau of Interplanetary Treaties
- Level 2: [Tourism](https://www.stnewhorizons.org/ai/traditions/tr_diplomacy_insider_trading.md) (`tr_diplomacy_insider_trading`) - after Bureau of Interplanetary Treaties
- Completion bonus: [Diplomacy Traditions Finished](https://www.stnewhorizons.org/ai/traditions/tr_diplomacy_finish.md) (`tr_diplomacy_finish`)

## AI weight

How strongly the AI prefers this tradition (not shown on the interactive page):

- `factor = 10`
- **More likely (x2)** if Has **Xenophile** ethic
- **More likely (x3)** if Has **Fanatic Xenophile** ethic

## Mentioned in this entry (1)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Authorities (1)

- [Machine Intelligence](https://www.stnewhorizons.org/ai/authorities/auth_machine_intelligence.md) (`auth_machine_intelligence`) - in: tradition swaps

---

[Traditions index](https://www.stnewhorizons.org/ai/traditions/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
