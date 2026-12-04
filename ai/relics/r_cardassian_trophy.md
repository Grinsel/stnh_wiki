# A superior Trophy

- **Type:** Relic
- **ID:** `r_cardassian_trophy`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_cardassian_trophy](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_cardassian_trophy)

## Description

Collection: Space Debris

Category: Monster Fragment

Origin: Cardassia PrimeAlpha Quadrant

Description: A gentle reminder to the Cardassian people who who is truly superior.

## Stats

- **Activation Duration:** 3600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 1000 (victory score)
- **Icon:** `r_cardassian_trophy_skull`
- **Portrait:** `GFX_relic_cardassian_trophy_skull`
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
  - +33% Shipyard Build Speed
  - -5% Ship Upkeep

## Active Effect (triggered effect when activated)

- *Celebrate Earth's Victory over Cardassia with decreased ship upkeep costs and shipyard build speed.*
- *Relic Activation Cooldown: 3600*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 100

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
