# Too many Tribbles

- **Type:** Relic
- **ID:** `r_tribble_5`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_tribble_5](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_tribble_5)

## Description

Collection: Lifeforms

Category: Alien Pet

Origin: Iota Geminorum IVIota GeminorumBeta Quadrant

Description: The soft cooing of this mountain of small fluffy creatures brings a sense of calm to those around them. Unless you're a Klingon.

## Stats

- **Activation Duration:** 1440
- **Cooldown after activation:** 1440 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 50 (victory score)
- **Icon:** `r_tribble_5`
- **Portrait:** `GFX_relic_tribble_5`
- **File:** `STH_monster_relics.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +1000 Food

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**
  - **Potential:**
    - *Always*
  - *Gentle soft cooing.*

## Active Effect (triggered effect when activated)

- *Feed Tribbles.*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 1440 days
  - Trigger event [STH_relics_flavour.805](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.805.md)

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 5

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
