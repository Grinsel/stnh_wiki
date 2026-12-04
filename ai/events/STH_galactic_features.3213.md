# STH_galactic_features.3213

- **Type:** Event
- **ID:** `STH_galactic_features.3213`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3213](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3213)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_galactic_features_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Controlled Fleet:**
  - **Where:**
    - Fleet flag *"party_ship"* is set
  - Set Event Locked: **no**

## Triggered By (3)

Events that fire this event:

- [Command Level Social](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3201.md) (`STH_galactic_features.3201`) - via option 1 "Invite another officer."
- [Time to Party](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3203.md) (`STH_galactic_features.3203`) - via option 1 "Invite another officer."
- [Time to Party](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3207.md) (`STH_galactic_features.3207`) - via option 1 "Time to enjoy."

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Command Level Social](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3201.md) (`STH_galactic_features.3201`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Command Level Social](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3201.md) (`STH_galactic_features.3201`)
- depth 1: [A celebration to remember](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3210.md) (`STH_galactic_features.3210`)
- depth 1: [`STH_galactic_features.3213`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3213.md) <- **this event**
- depth 2: [A good night after all](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3205.md) (`STH_galactic_features.3205`)
- depth 2: [A disappointing night](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3206.md) (`STH_galactic_features.3206`)
- depth 2: [Time to Party](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3207.md) (`STH_galactic_features.3207`)
- depth 2: [Time to Party](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3203.md) (`STH_galactic_features.3203`)
- depth 3: [Entry Refused](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3204.md) (`STH_galactic_features.3204`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
