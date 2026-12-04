# Offer Accepted

- **Type:** Event
- **ID:** `STH_warpcapable.85`
- **Listed in:** [Events > STH_warpcapable](https://www.stnewhorizons.org/ai/events/groups/sth-warpcapable.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.85](https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.85)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_warpcapable` (faction: generic, category: war, 49 events)
- **Title:** Offer Accepted (text key `STH_warpcapable.85.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_warp_capable_mechanics.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Our Obsidian Order agents within \[root.from.GetName\] have sufficiently persuaded them that a closer alliance with the Cardassian Union will be within their best interests soon, the resources of this planet will be within our control.

## Description variant 2 of 3

The Tal Shiar has successfully maneuvered the officials of \[root.from.GetName\] to make the correct political decisions and ally themselves with the Romulan Star Empire as a vassal state.

## Description variant 3 of 3

Our diplomats have successfully bribed the right political figures within \[root.from.GetName\] and convinced them of the financial results of a closer business relationship with us. As they say, the Great River moves in mysterious ways.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Start Situation:**
  - Type: Minor Empire Integration
  - **Target:** root.from

## Triggered By (1)

Events that fire this event:

- [Offer to be Integrated](https://www.stnewhorizons.org/ai/events/STH_warpcapable.83.md) (`STH_warpcapable.83`) - via option 1 "Begin Membership Journey."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Offer to be Integrated](https://www.stnewhorizons.org/ai/events/STH_warpcapable.83.md) (`STH_warpcapable.83`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Offer to be Integrated](https://www.stnewhorizons.org/ai/events/STH_warpcapable.83.md) (`STH_warpcapable.83`)
- depth 1: [Offer Rejected](https://www.stnewhorizons.org/ai/events/STH_warpcapable.84.md) (`STH_warpcapable.84`)
- depth 1: [Offer Accepted](https://www.stnewhorizons.org/ai/events/STH_warpcapable.85.md) (`STH_warpcapable.85`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
