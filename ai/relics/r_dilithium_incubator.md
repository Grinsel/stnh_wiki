# Xahean Dilithium Incubator

- **Type:** Relic
- **ID:** `r_dilithium_incubator`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_dilithium_incubator](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_dilithium_incubator)

## Description

Collection: Energetic Artifacts

Category: Warp Engine Components

Origin: XaheaXaheaBeta Quadrant

Description: An experimental device created by the Xaheans, the dilithium incubator is able to repair and recrystallise fractured dilithium crystals.

## Stats

- **Activation Duration:** 600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 500 (victory score)
- **Icon:** `r_dilithium_incubator`
- **Portrait:** `GFX_relic_dilithium_incubator`
- **File:** `STH_monster_relics.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +150 Unity

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**
  - **Potential:**
    - *Always*
  - +1% Dilithium Production

## Active Effect (triggered effect when activated)

- *Overcharge Incubator.*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days
  - Trigger event [STH_relics_flavour.951](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.951.md)

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 50

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
