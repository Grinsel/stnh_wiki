# Doomsday Machine Fragment

- **Type:** Relic
- **ID:** `r_doomsday_machine_fragment`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_doomsday_machine_fragment](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_doomsday_machine_fragment)

## Description

Collection: Space Debris

Category: Monster Fragment

Origin: Extragalactic

Description: A chunk of solid Neutronium, gathered from the wreckage of the Doomsday Machine.

## Stats

- **Activation Duration:** 600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 1000 (victory score)
- **Icon:** `r_doomsday_machine_fragment`
- **Portrait:** `GFX_relic_doomsday_machine_fragment`
- **File:** `STH_monster_relics.txt`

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
  - +10% Engineering Research

## Active Effect (triggered effect when activated)

- *Gain a moderate amount of research by letting scientists use a portion of the Neutronium.*
- *Relic Activation Cooldown: 3600*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days
  - Trigger event [STH_relics_flavour.200](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.200.md)

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 100

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
