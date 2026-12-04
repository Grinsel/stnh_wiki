# Secure Shipping

- **Type:** Tradition
- **ID:** `tr_diplomacy_secure_shipping`
- **Listed in:** [Traditions > Diplomacy Traditions](https://www.stnewhorizons.org/ai/traditions/groups/diplomacy-traditions.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=traditions&select=tr_diplomacy_secure_shipping](https://www.stnewhorizons.org/governments.html?tab=traditions&select=tr_diplomacy_secure_shipping)

## Properties

- **Tree:** Diplomacy Traditions (`diplomacy`)
- **Role:** Tradition (`node`)
- **Position:** level 2 of 2
- **File:** `STH_traditions.txt`
- **Icon:** `tr_diplomacy_secure_shipping`

## Description

Our security improves the $MOD_COUNTRY_LOCAL_TRADE_PROTECTION_ADD$ by +5.

## Modifiers

Effects of this tradition:

- **Modifier:**
  - +1% Trade Value

## Requirements

Conditions to adopt this tradition (possible):

- Has adopted tradition **Trade Agreements**

## Tradition swaps

Replacement versions of this tradition for empires matching the trigger:

- Name: Indoctrination
- **Trigger:**
  - Is Undine Empire: AND Xenophobe Country Traditions:
- **Modifier:**
  - **Modifier:**
    - +0.1 Governing Ethics Attraction
- Name: Infiltration
- **Trigger:**
  - Is Undine Empire: **yes**
- **Modifier:**
  - **Modifier:**
    - +10 Base Intel
    - -100% Spy Network Decay Mult
- Name: Material Analysis
- **Trigger:**
  - Has authority type **Machine Intelligence**
- **Modifier:**
  - **Modifier:**
    - -5% Jobs Upkeep
- Name: Shining Gemstones
- **Trigger:**
  - Country flag *"ferengi_alliance"* is set
- `modifier = null`

## Tradition tree: Diplomacy Traditions

Unlocks after (arrows into this tradition):

- [Trade Agreements](https://www.stnewhorizons.org/ai/traditions/tr_diplomacy_open_markets.md) (`tr_diplomacy_open_markets`)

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

- `factor = 5000`

## Mentioned in this entry (3)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Authorities (1)

- [Machine Intelligence](https://www.stnewhorizons.org/ai/authorities/auth_machine_intelligence.md) (`auth_machine_intelligence`) - in: tradition swaps

### Traditions (2)

- [Material Analysis](https://www.stnewhorizons.org/ai/traditions/tr_versatility_material_analysis.md) (`tr_versatility_material_analysis`) - in: tradition swaps
- [Trade Agreements](https://www.stnewhorizons.org/ai/traditions/tr_diplomacy_open_markets.md) (`tr_diplomacy_open_markets`) - in: requirements

---

[Traditions index](https://www.stnewhorizons.org/ai/traditions/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
