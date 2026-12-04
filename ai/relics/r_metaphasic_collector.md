# Metaphasic Collector

- **Type:** Relic
- **ID:** `r_metaphasic_collector`
- **Listed in:** [Relics](https://www.stnewhorizons.org/ai/relics/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=relics&select=r_metaphasic_collector](https://www.stnewhorizons.org/economy.html?tab=relics&select=r_metaphasic_collector)

## Description

Collection: Starships

Category: Support Vessels

Origin: Ba'kuBriar PatchAlpha Quadrant

Description: With the Ba'ku system under the control of the \[Root.GetName\], technology has been developed to harvest the metaphasic radiation within the rings, entailing the use of a piece of equipment known as an injector assembly to be launched from the Collector right into the rings of Ba'ku. There it will start a thermolytic reaction, the radiation of which to be collected by the collector.

## Stats

- **Activation Duration:** 600
- **Cooldown after activation:** 3600 days (the active effect applies the modifier `relic_activation_cooldown` for this long)
- **Score:** 500 (victory score)
- **Icon:** `r_metaphasic_collector`
- **Portrait:** `GFX_relic_metaphasic_collector`
- **File:** `STH_monster_relics.txt`

## Resources (activation cost and production)

- Category: Relics
- **Cost:**
  - +150 Unity

## Modifiers (passive effect while owned)

- **Triggered Country Modifier:**
  - **Potential:**
    - *Always*
  - +5 Leader Lifespan

## Active Effect (triggered effect when activated)

- *Launch Injector Assembly.*
- ***Behind the scenes:***
  - Apply modifier **"Relic Activation Cooldown"** for 3600 days
  - Trigger event [STH_relics_flavour.1001](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1001.md)

## Possible (conditions to activate)

- **None of the following:**
  - **For any owned planet where:**
    - Has Carrier Flag: Baku Metaphasic
- **Not:** Has active modifier **Relic Activation Cooldown**

## AI weight (how much the AI wants to activate it)

- Base priority: 50

---

[Relics index](https://www.stnewhorizons.org/ai/relics/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
