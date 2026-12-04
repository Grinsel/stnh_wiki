# STH_cheronite.2

- **Type:** Event
- **ID:** `STH_cheronite.2`
- **Listed in:** [Events > STH_cheronite](https://www.stnewhorizons.org/ai/events/groups/sth-cheronite.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cheronite&selectedEvent=STH_cheronite.2](https://www.stnewhorizons.org/events.html?namespace=STH_cheronite&selectedEvent=STH_cheronite.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_cheronite` (faction: generic, category: story, 10 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_cheronite_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every owned planet:**
  - Destroy Colony: **yes**
  - Change Pc: Class Z (Irradiated)
  - Reroll Deposits: **yes**
  - Remove modifier **"Class M (Frost Desert)"**
- **For every country:**
  - **Where:**
    - Has communications with The root scope
  - Trigger event [STH_cheronite.3](https://www.stnewhorizons.org/ai/events/STH_cheronite.3.md)

## Triggers (1)

Events this event fires:

- [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.3.md) (`STH_cheronite.3`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_cheronite.2`](https://www.stnewhorizons.org/ai/events/STH_cheronite.2.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_cheronite.2`](https://www.stnewhorizons.org/ai/events/STH_cheronite.2.md) <- **this event**
- depth 1: [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.3.md) (`STH_cheronite.3`)
- depth 2: [`STH_cheronite.4`](https://www.stnewhorizons.org/ai/events/STH_cheronite.4.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
