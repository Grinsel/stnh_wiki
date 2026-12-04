# Inner Abronath Piece

- **Type:** Relic
- **ID:** `r_abronath_1`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_abronath_1](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_abronath_1)

## Description

Collection: Energetic Artifacts

Category: Device Components

Origin: Unknown

Description: The inner mechanism of the device known as the Abronath. It looks like two pieces have broken off from it, and will need to be found before it can be used.

## Stats

- **Activation Duration:** 3600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 100 (victory score)
- **Icon:** `r_abronath_1`
- **Portrait:** `GFX_relic_abronath_1`
- **File:** `STH_Abronath.txt`

## Resources (activation cost and production)

- Category: Relics
- **Produces:**
  - +10 Engineering Research

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**
  - **Potential:**
    - *Always*

## Active Effect (triggered effect when activated)

- *This relic has no active effect without it's other pieces.*
- Trigger event [STH_abronath.211](https://www.stnewhorizons.org/ai/events/STH_abronath.211.md)
- Apply modifier **"Relic Activation Cooldown"** for 3600 days

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 100

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
