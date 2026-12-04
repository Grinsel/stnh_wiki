# Tantalus Device

- **Type:** Relic
- **ID:** `r_tantalus_device`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_tantalus_device](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_tantalus_device)

## Description

Collection: Weapons and Armor

Category: Personal Devices

Origin: Mirror Universe

Description: Controlling the mysterious Tantalus Field, this device has a handy side effect of making people just 'disappear'.

## Stats

- **Activation Duration:** 3600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 500 (victory score)
- **Icon:** `r_tantalus_device`
- **Portrait:** `GFX_relic_tantalus_device`
- **File:** `STH_mirror_relics.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +100 Unity

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**
  - **Potential:**
    - *Always*
  - +15% Rivalries Influence Production

## Active Effect (triggered effect when activated)

- *Use Tantalus Device.*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days
- Trigger event [STH_relics_flavour.2101](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2101.md)

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 5

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
