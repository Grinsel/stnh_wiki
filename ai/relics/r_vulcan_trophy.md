# A memento from defeating the Vulcans

- **Type:** Relic
- **ID:** `r_vulcan_trophy`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_vulcan_trophy](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_vulcan_trophy)

## Description

Collection: Starships

Category: War Trophy

Origin: VulcanVulcanBeta Quadrant

Description: A prize from our victory over the Vulcans.

## Stats

- **Activation Duration:** 3600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 1000 (victory score)
- **Icon:** `r_vulcan_trophy_skull`
- **Portrait:** `GFX_relic_vulcan_trophy_skull`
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
  - +20% Physics Research
  - +35% Survey Speed

## Active Effect (triggered effect when activated)

- *Celebrate Earth's Victory with increased physics research output and ship survey speed.*
- *Relic Activation Cooldown: 3600*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 100

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
