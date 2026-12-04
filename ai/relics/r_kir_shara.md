# Kir'Shara

- **Type:** Relic
- **ID:** `r_kir_shara`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_kir_shara](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_kir_shara)

## Description

Collection: Religious Artifacts

Category: Psionic Artifacts

Origin: Vulcan40 EridaniAlpha Quadrant

Description: The Kir'Shara is an ancient Vulcan artifact containing the writings of Surak.

## Stats

- **Activation Duration:** 600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 1000 (victory score)
- **Icon:** `r_vulcan_kir_shara`
- **Portrait:** `GFX_relic_vulcan_kir_shara`
- **File:** `STH_vulcan_relics.txt`

## Resources (activation cost and production)

- Category: Relics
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
  - +3% Research Speed

## Active Effect (triggered effect when activated)

- *Seek meaning within the Kir'Shara.*
- *Relic Activation Cooldown: 3600*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days
  - **If the following is true:**
    - Species class is **Humanoid**
  - **Then do:**
    - Trigger event [STH_relics_flavour.300](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.300.md)
  - **Otherwise:**
    - Trigger event [STH_relic_hunters.300](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.300.md)

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 100

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
