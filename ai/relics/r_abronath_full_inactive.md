# Dormant Abronath

- **Type:** Relic
- **ID:** `r_abronath_full_inactive`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_abronath_full_inactive](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_abronath_full_inactive)

## Description

Collection: Energetic Artifacts

Category: Reconstructed Artifacts

Origin: Unknown

Description: The reconstructed parts form a singular device, which currently lies dormant.

## Stats

- **Activation Duration:** 2100
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 500 (victory score)
- **Icon:** `r_abronath`
- **Portrait:** `GFX_relic_abronath`
- **File:** `STH_Abronath.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +100 Unity

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**
  - **Potential:**
    - *Always*

## Active Effect (triggered effect when activated)

- *Powering the inactive Abronath can begin*
- *Relic Activation Cooldown: 3600*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days
  - Trigger event [STH_abronath.10](https://www.stnewhorizons.org/ai/events/STH_abronath.10.md)
  - Trigger event [STH_abronath.101](https://www.stnewhorizons.org/ai/events/STH_abronath.101.md)

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 10

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
