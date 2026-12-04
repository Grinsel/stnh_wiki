# A memento from humanity's First Contact

- **Type:** Relic
- **ID:** `r_first_contact_memento`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_first_contact_memento](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_first_contact_memento)

## Description

Collection: Starships

Category: Historical Vessels

Origin: EarthSolAlpha Quadrant

Description: A memento taken from the actual first contact between Earth and Vulcan.

## Stats

- **Activation Duration:** 3600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 1000 (victory score)
- **Icon:** `r_phoenix`
- **Portrait:** `GFX_relic_phoenix`
- **File:** `STH_human_relics.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +25 Unity
- **Produces:**
  - **Trigger:**
    - **Any one of:**
      - Species class is **Humanoid**
      - **Any Owned Pop Group:**
        - Species class is **Humanoid**
        - Has Citizenship Rights: **yes**
  - +10 Unity

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**
  - **Potential:**
    - **Any one of:**
      - Species class is **Humanoid**
      - **Any Owned Pop Group:**
        - Species class is **Humanoid**
        - Has Citizenship Rights: **yes**
  - +5% Unity Production

## Active Effect (triggered effect when activated)

- *Activate to remind all of the Federation the importance of First Contact Day.*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days
- Trigger event [STH_relics_flavour.2150](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2150.md)

## Possible (conditions to activate)

- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 10

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
