# Enigma Tales

- **Type:** Relic
- **ID:** `r_enigma_tales`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_enigma_tales](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_enigma_tales)

## Description

Collection: Written Works

Category: Popular Literature

Origin: CardassiaCardassiaAlpha Quadrant

Description: Written by Shoggoth, the novel covers numerous suspects, all being found guilty of similar crime with the mystery lying in the discovery of who exactly was guilty of what.

## Stats

- **Activation Duration:** 600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 300 (victory score)
- **Icon:** `r_cardbook2`
- **Portrait:** `GFX_relic_cardbook2`
- **File:** `STH_cardassian_relics.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +50 Unity
- **Produces:**
  - **Trigger:**
    - **Any one of:**
      - Species class is **Humanoid**
      - **Any Owned Pop Group:**
        - Species class is **Humanoid**
        - Has Citizenship Rights: **yes**
  - +10 Unity

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**
  - **Potential:**
    - **Any one of:**
      - Species class is **Humanoid**
      - **Any Owned Pop Group:**
        - Species class is **Humanoid**
        - Has Citizenship Rights: **yes**
  - +2% Society Research

## Active Effect (triggered effect when activated)

- *Review the Literature.*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days
  - **If the following is true:**
    - Species class is **Humanoid**
  - **Then do:**
    - Trigger event [STH_relics_flavour.501](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.501.md)
  - **Otherwise:**
    - Trigger event [STH_relic_hunters.301](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.301.md)

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 100

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
