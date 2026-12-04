# Undine Bio-Data Packet

- **Type:** Relic
- **ID:** `r_undine_bio_packet`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_undine_bio_packet](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_undine_bio_packet)

## Description

Collection: Energetic Artifacts

Category: Device Components

Origin: Fluidic Space

Description: A bio storage device detailing lost knowledge that was taken from the Undine as part of the great schism.

## Stats

- **Activation Duration:** 2000
- **Cooldown after activation:** 2000 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 500 (victory score)
- **Icon:** `r_undine_reward`
- **Portrait:** `GFX_relic_undine_reward`
- **File:** `STH_monster_relics.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +25 Unity

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**
  - **Potential:**
    - *Always*
  - +0.1 Army Morale
  - +5% Engineering Research
  - +5% Country Society Tech Research Speed
  - +0.1 Citizen Happiness

## Active Effect (triggered effect when activated)

- *Activating this relic will grant research bonus and the potential to lock ancient secrets.*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 2000 days
- Trigger event [STH_undine_story.35](https://www.stnewhorizons.org/ai/events/STH_undine_story.35.md)

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 10

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
