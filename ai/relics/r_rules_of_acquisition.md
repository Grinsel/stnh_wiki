# Rules of Acquisition

- **Type:** Relic
- **ID:** `r_rules_of_acquisition`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_rules_of_acquisition](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_rules_of_acquisition)

## Description

Collection: Written Works

Category: Governing Documents

Origin: FerenginarVentarus IdrilonAlpha Quadrant

Description: The Ferengi Rules of Acquisition are a collection of two hundred and eighty-five sayings that form the basis of Ferengi philosophy.

## Stats

- **Activation Duration:** 600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 1000 (victory score)
- **Icon:** `r_ferengi_rules_of_acquisition`
- **Portrait:** `GFX_relic_ferengi_rules_of_acquisition`
- **File:** `STH_ferengi_relics.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +100 Unity
- **Produces:**
  - **Trigger:**
    - **Any one of:**
      - Species class is **Humanoid**
      - **Any Owned Pop Group:**
        - Species class is **Humanoid**
        - Has Citizenship Rights: **yes**
  - +10 Unity

## Active Effect (triggered effect when activated)

- *Seek guidance within the Rules of Acquisition.*
- *Relic Activation Cooldown: 3600*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days
  - **If the following is true:**
    - Species class is **Humanoid**
  - **Then do:**
    - Trigger event [STH_relics_flavour.100](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.100.md)
  - **Otherwise:**
    - Trigger event [STH_relic_hunters.200](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.200.md)

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 100

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
