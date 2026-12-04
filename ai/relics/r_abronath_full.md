# The Abronath

- **Type:** Relic
- **ID:** `r_abronath_full`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_abronath_full](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_abronath_full)

## Description

Collection: Weapons and Armor

Category: Weapons of Mass Destruction

Origin: AltamidAltamidAlpha Quadrant

Description: The fully reassembled and activated Abronath, able to provide a powerful weapon to orbiting warships capable of wiping out all organic life upon a planet.

## Stats

- **Activation Duration:** 3600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 5000 (victory score)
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

- Set country flag *"owns_full_abronath"*
- *Fleets can now use the Abronath Orbital Bombardment stance against planets if their bombardment policy allows full scale bombardment.*
- *Relic Activation Cooldown: 3600*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days
  - Apply modifier **"Reassembled Abronath"** for 3600 days

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 10

## Flags set

- `owns_full_abronath`

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
