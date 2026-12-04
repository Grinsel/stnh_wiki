# Relic Out of Time

- **Type:** Relic
- **ID:** `r_relic_out_of_time`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_relic_out_of_time](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_relic_out_of_time)

## Description

Collection: Starships

Category: Support Vessels

Origin: Unknown

Description: The mysterious relic that appears to be from another time.

## Stats

- **Activation Duration:** 3600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 500 (victory score)
- **Icon:** `r_out_of_time`
- **Portrait:** `GFX_relic_out_of_time`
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

- *Break Encryption.*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days
- Trigger event [STH_relics_flavour.1800](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1800.md)

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 10

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
