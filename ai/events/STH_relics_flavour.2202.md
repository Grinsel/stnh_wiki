# The station is ripped apart

- **Type:** Event
- **ID:** `STH_relics_flavour.2202`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2202](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2202)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** The station is ripped apart (text key `STH_relics_flavour.2202.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

With the gravimetric disturbances getting worse and worse by the minute, the station is getting pulled out of its position and shortly thereafter all the structural stress becomes too much for it to handle and the station is ripped to pieces killing everyone on board.

Reports from the area indicate a white ghost-like creature leaving the area after the station was destroyed.

## Options (1)

1. The scientists sacrifices will be remembered.

## Option 1 of 1: The scientists sacrifices will be remembered.

Button text key: `STH_relics_flavour.2202.a`

### Effects

- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"r_crystalline_jewel_study_location"* is set
  - Destroy Ship: This
- **The owner:**
  - Remove Relic: Crystalline jewel
  - Small Scaling Physics Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [Gravimetric disturbances getting severe!](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2201.md) (`STH_relics_flavour.2201`) - via option 1 "Continue the experiments."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_relics_flavour.2200`](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2200.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_relics_flavour.2200`](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2200.md)
- depth 1: [Gravimetric disturbances getting severe!](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2201.md) (`STH_relics_flavour.2201`)
- depth 2: [The station is ripped apart](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2202.md) (`STH_relics_flavour.2202`) <- **this event**
- depth 2: [The jewel beamed to space](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2203.md) (`STH_relics_flavour.2203`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
