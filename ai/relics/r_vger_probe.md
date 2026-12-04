# Voyager 6 Relic

- **Type:** Relic
- **ID:** `r_vger_probe`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_vger_probe](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_vger_probe)

## Description

Collection: Space Debris

Category: Monster Fragment

Origin: Earth Extragalactic

Description: The core of the Vger Probe turned out to be made from Voyager 6 thought lost forever. The databanks are a source of much potential research.

## Stats

- **Activation Duration:** 600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 500 (victory score)
- **Icon:** `r_vger_probe`
- **Portrait:** `GFX_vger_probe`
- **File:** `STH_monster_relics.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +150 Unity

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**
  - **Potential:**
    - *Always*
  - +100% Society Research

## Active Effect (triggered effect when activated)

- *Overcharge the energy source to get a large boost.*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days
  - Trigger event [STH_relics_flavour.750](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.750.md)

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 100

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
