# Tox Uthat

- **Type:** Relic
- **ID:** `r_tox_uthat`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_tox_uthat](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_tox_uthat)

## Description

Collection: Weapons and Armor

Category: Weapons of Mass Destruction

Origin: Displaced RisaEpsilon CetiAlpha Quadrant

Description: The Tox Uthat is a quantum phase inhibitor, a device capable of halting all nuclear fusion within a star. Quantum dating of the artifact puts it's creation centuries from now.

## Stats

- **Activation Duration:** 1800
- **Cooldown after activation:** 1800 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 500 (victory score)
- **Icon:** `r_tox_uthat`
- **Portrait:** `GFX_relic_tox_uthat`
- **File:** `STH_monster_relics.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +150 Unity

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**
  - **Potential:**
    - *Always*
  - +5% Country Physics Tech Research Speed

## Active Effect (triggered effect when activated)

- *Activate Tox Uthat.*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 1800 days
- Trigger event [STH_relics_flavour.1606](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1606.md)

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 100

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
