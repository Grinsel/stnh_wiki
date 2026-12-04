# Time Crystal Device

- **Type:** Relic
- **ID:** `r_time_crystal_bracelet`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_time_crystal_bracelet](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_time_crystal_bracelet)

## Description

Collection: Weapons and Armor

Category: Personal Devices

Origin: Harcourt Fenton Mudd

Description: This mysterious wrist worn device allows the wielder to cause a temporal loop for a short period of time, allowing endless possibilities.

## Stats

- **Activation Duration:** 1440
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 500 (victory score)
- **Icon:** `r_time_crystal_bracelet`
- **Portrait:** `GFX_relic_time_crystal_bracelet`
- **File:** `STH_monster_relics.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +150 Unity

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**
  - **Potential:**
    - *Always*
  - +1 Base Sr Time Crystal Production

## Active Effect (triggered effect when activated)

- *Activate Time Crystal Device.*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days
- Trigger event [STH_relics_flavour.1301](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1301.md)

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 5

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
