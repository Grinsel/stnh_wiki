# Perhaps Resistance is not so futile

- **Type:** Relic
- **ID:** `r_borg_trophy`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_borg_trophy](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_borg_trophy)

## Description

Collection: Space Debris

Category: Monster Fragment

Origin: The Borg CubeDelta Quadrant

Description: A piece of Borg technology collected from a defeated drone.

## Stats

- **Activation Duration:** 3600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 1000 (victory score)
- **Icon:** `r_borg_trophy_skull`
- **Portrait:** `GFX_relic_borg_trophy_skull`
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
  - +30% Minerals Production
  - +10% Engineering Research
  - +20% Damage Vs Country Type Borg Collective Mult

## Active Effect (triggered effect when activated)

- *Celebrate Earth's Victory over the Collective with increased engineering output and mineral production.*
- *Relic Activation Cooldown: 3600*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 100

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
