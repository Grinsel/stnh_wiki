# Ressikian Flute

- **Type:** Relic
- **ID:** `r_ressikian_flute`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_ressikian_flute](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_ressikian_flute)

## Description

Collection: Space Debris

Category: Musical Instrument

Origin: (Probe)KataanKataan

Description: The last remnant of the Ressikian civilisation, who imprinted a probe with an entire life's experience as a rememberance of their world.

## Stats

- **Activation Duration:** 720
- **Cooldown after activation:** 720 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 100 (victory score)
- **Icon:** `r_flute`
- **Portrait:** `GFX_relic_flute`
- **File:** `STH_monster_relics.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +10 Unity

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**
  - **Potential:**
    - *Always*

## Active Effect (triggered effect when activated)

- *Play the Flute.*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 720 days
  - Trigger event [STH_relics_flavour.400](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.400.md)

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 100

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
