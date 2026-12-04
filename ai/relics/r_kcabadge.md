# Klingon-Cardassian Alliance Symbol

- **Type:** Relic
- **ID:** `r_kcabadge`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_kcabadge](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_kcabadge)

## Description

Collection: Heraldry

Category: Personal Insignia

Origin: Mirror Universe

Description: This combadge is all that remains of the Klingon-Cardassian Alliance invasion from a breach between dimensions.

## Stats

- **Activation Duration:** 600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 300 (victory score)
- **Icon:** `r_kcabadge`
- **Portrait:** `GFX_relic_kcabadge`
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

- *Study 'Mirror' Artifact.*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days
  - Trigger event [STH_relics_flavour.601](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.601.md)

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 100

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
