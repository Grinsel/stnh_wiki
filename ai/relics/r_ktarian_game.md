# An Addictive Ktarian Game

- **Type:** Relic
- **ID:** `r_ktarian_game`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_ktarian_game](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_ktarian_game)

## Description

Collection: Cultural Artifacts

Category: Electronic Entertainment

Origin: KtariaKtariaAlpha Quadrant

Description: An addictive single player game from the planet Ktaria.

## Stats

- **Activation Duration:** 3600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 500 (victory score)
- **Icon:** `r_ktarian_game`
- **Portrait:** `GFX_relic_ktarian_game`
- **File:** `STH_monster_relics.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +25 Unity

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**
  - **Potential:**
    - *Always*
  - +0.15 Army Morale
  - +5% Physics Research
  - +0.1 Citizen Happiness

## Active Effect (triggered effect when activated)

- *Activating this relic grants a number of perks to your population, but be careful it's highly addictive.*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days
- Trigger event [STH_warpcapable.13](https://www.stnewhorizons.org/ai/events/STH_warpcapable.13.md)

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 10

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
