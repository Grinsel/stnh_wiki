# Assimilated Tribble

- **Type:** Relic
- **ID:** `r_borg_tribble`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_borg_tribble](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_borg_tribble)

## Description

Collection: Lifeforms

Category: Alien Pet

Origin: Iota Geminorum IVIota GeminorumBeta Quadrant

Description: Not every assimilated creature brings the Collective closer to perfection. This is preserved for research purposes.

## Stats

- **Activation Duration:** 1440
- **Cooldown after activation:** 1440 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 50 (victory score)
- **Icon:** `r_borg_tribble`
- **Portrait:** `GFX_relic_borg_tribble`
- **File:** `STH_monster_relics.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +2 Supplies

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**
  - **Potential:**
    - *Always*
  - *Gentle soft cooing.*

## Active Effect (triggered effect when activated)

- *Gentle cooing brings harmony to the Collective, but has no other active effect.*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 1440 days

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 5

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
