# Echo Papa Drone

- **Type:** Relic
- **ID:** `r_echo_papa_drone`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_echo_papa_drone](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_echo_papa_drone)

## Description

Collection: Weapons and Armor

Category: Drones

Origin: MinosLorenze Cluster

Description: The remnants of a powerful Echo Papa drone stand as a reminder of the 'arsenal of freedom'.

## Stats

- **Activation Duration:** 1440
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 500 (victory score)
- **Icon:** `r_echo_papa_drone`
- **Portrait:** `GFX_relic_echo_papa_drone`
- **File:** `STH_monster_relics.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +150 Unity

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**
  - **Potential:**
    - *Always*
  - +1% Engineering Research

## Active Effect (triggered effect when activated)

- *Reactivate Echo Papa Drones.*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days
- Trigger event [STH_relics_flavour.1400](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1400.md)

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 5

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
