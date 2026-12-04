# colAndor Scrolls

- **Type:** Relic
- **ID:** `r_colAndor_scrolls`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_colAndor_scrolls](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_colAndor_scrolls)

## Description

Collection: Written Works

Category: Governing Documents

Origin: AndoriaProcyonBeta Quadrant

Description: The ColAndor Scrolls are a revered Andorian artefact that has served as inspiration and guidance for the formation of governments. They were displayed as part of a cultural exhibition for the Tellarites, to demonstrate how they could establish their own government, but were stolen.

## Stats

- **Activation Duration:** 600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 1000 (victory score)
- **Icon:** `r_andorian_colAndor_scrolls`
- **Portrait:** `GFX_relic_andorian_colAndor_scrolls`
- **File:** `STH_andorian_relics.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +150 Unity
- **Produces:**
  - **Trigger:**
    - **Any one of:**
      - Species class is **Humanoid**
      - Species class is **Humanoid**
      - **Any Owned Pop Group:**
        - Species class is **Humanoid** OR Species class is **Humanoid**
        - Has Citizenship Rights: **yes**
  - +5 Influence

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**
  - **Potential:**
    - **Any one of:**
      - Species class is **Humanoid**
      - Species class is **Humanoid**
      - **Any Owned Pop Group:**
        - Species class is **Humanoid** OR Species class is **Humanoid**
        - Has Citizenship Rights: **yes**
  - +5% Unity Production
  - -10% Claim Influence Cost

## Active Effect (triggered effect when activated)

- Large Scaling Unity Reward: **yes**
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 100

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
