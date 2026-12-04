# Better than Saurian Brandy

- **Type:** Relic
- **ID:** `r_saurian_trophy`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_saurian_trophy](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_saurian_trophy)

## Description

Collection: Starships

Category: Historical Vessels

Origin: Lyaksti'ktonPsi SerpentisAlpha Quadrant

Description: A trophy to help celebrate crushing the lizards.

## Stats

- **Activation Duration:** 3600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 1000 (victory score)
- **Icon:** `r_saurian_trophy_skull`
- **Portrait:** `GFX_relic_saurian_trophy_skull`
- **File:** `STH_confederation_relics.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +150 Unity
- **Produces:**
  - +10 Unity

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**
  - **Potential:**
    - *Always*
  - +5% Influence Production
  - +5% Unity Production

## Active Effect (triggered effect when activated)

- *Celebrate Earth's Victory with extra unity and influence income.*
- *Relic Activation Cooldown: 3600*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 100

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
