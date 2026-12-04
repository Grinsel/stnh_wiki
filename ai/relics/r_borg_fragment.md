# Borg Hull Fragment

- **Type:** Relic
- **ID:** `r_borg_fragment`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_borg_fragment](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_borg_fragment)

## Description

Collection: Space Debris

Category: Monster Fragment

Origin: CubeDelta Quadrant

Description: A piece of Borg technology collected from a destroyed cube that was meant to destroy us.

## Stats

- **Activation Duration:** 1800
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 500 (victory score)
- **Icon:** `r_borg_wreckage`
- **Portrait:** `GFX_relic_borg_wreckage`
- **File:** `STH_monster_relics.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +25 Unity

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**
  - **Potential:**
    - *Always*
  - +5% Engineering Research
  - +5% Physics Research

## Active Effect (triggered effect when activated)

- *Activate to research the Borg technology fragment.*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days
- Trigger event [STH_relics_flavour.2160](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2160.md)

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 10

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
