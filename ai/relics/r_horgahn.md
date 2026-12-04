# Horga'hn

- **Type:** Relic
- **ID:** `r_horgahn`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_horgahn](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_horgahn)

## Description

Collection: Cultural Artifacts

Category: Carvings

Origin: RisaEpsilon CetiAlpha Quadrant

Description: A Horga'hn is a statuette that served as a fertility symbol on Risa. It is believed that to own one was to call forth its powers. Displaying one publicly indicates that one is seeking jamaharon, a mysterious and pleasurable practice native to that world.

## Stats

- **Activation Duration:** 600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 500 (victory score)
- **Icon:** `r_horgahn`
- **Portrait:** `GFX_relic_horgahn`
- **File:** `STH_monster_relics.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +150 Unity

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**
  - **Potential:**
    - *Always*
  - +1% Pop Growth

## Active Effect (triggered effect when activated)

- *Seek Jamaharon.*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days
  - Trigger event [STH_relics_flavour.901](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.901.md)

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 50

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
