# Crystalline jewel

- **Type:** Relic
- **ID:** `r_crystalline_jewel`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_crystalline_jewel](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_crystalline_jewel)

## Description

A quartz like crystalline jewel.

## Stats

- **Activation Duration:** 3600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 400 (victory score)
- **Icon:** `r_crystalline_jewel`
- **Portrait:** `GFX_r_crystalline_jewel`
- **File:** `STH_cystalline_jewel_relic.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +150 Energy Credits

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**

## Active Effect (triggered effect when activated)

- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days
  - Trigger event [STH_relics_flavour.2200](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2200.md)
- Apply modifier **"Run Experiments on the Jewel"** for 3600 days

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 100

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
