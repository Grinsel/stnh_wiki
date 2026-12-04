# The jewel beamed to space

- **Type:** Event
- **ID:** `STH_relics_flavour.2203`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2203](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2203)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** The jewel beamed to space (text key `STH_relics_flavour.2203.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_ghost_creature` ([image](https://www.stnewhorizons.org/pictures/ghost_creature.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

With the gravimetric disturbances getting worse by the minute a quick decision is made to beam the jewel to space. After the transport is completed the scientists on-board the station observe a white ghost like creature emerging and leaving the area.

## Options (1)

1. An actual life form was inside the jewel.

## Option 1 of 1: An actual life form was inside the jewel.

Button text key: `STH_relics_flavour.2203.a`

### Effects

- **The owner:**
  - Remove Relic: Crystalline jewel
  - Small Fixed Unity Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [Gravimetric disturbances getting severe!](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2201.md) (`STH_relics_flavour.2201`) - via option 2 "Get rid of the jewel."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_relics_flavour.2200`](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2200.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_relics_flavour.2200`](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2200.md)
- depth 1: [Gravimetric disturbances getting severe!](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2201.md) (`STH_relics_flavour.2201`)
- depth 2: [The station is ripped apart](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2202.md) (`STH_relics_flavour.2202`)
- depth 2: [The jewel beamed to space](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2203.md) (`STH_relics_flavour.2203`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
