# STH_nemesis.43

- **Type:** Event
- **ID:** `STH_nemesis.43`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.43](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.43)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_nemesis_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The owner:**
    - Country flag *"nemesis_rescue_attempt"* is set
- **Then do:**
  - Trigger event [STH_nemesis.47](https://www.stnewhorizons.org/ai/events/STH_nemesis.47.md)
- **If the following is true:**
  - **The owner:**
    - Country flag *"nemesis_flee"* is set
- **Then do:**
  - Trigger event [STH_nemesis.48](https://www.stnewhorizons.org/ai/events/STH_nemesis.48.md)

## Triggers (2)

Events this event fires:

- [Nemesis - Battle at \[nemesis_battle.GetName\]](https://www.stnewhorizons.org/ai/events/STH_nemesis.47.md) (`STH_nemesis.47`) - from the event's own effects (not a specific option)
- [Nemesis - Battle at \[nemesis_battle.GetName\]](https://www.stnewhorizons.org/ai/events/STH_nemesis.48.md) (`STH_nemesis.48`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_nemesis.43`](https://www.stnewhorizons.org/ai/events/STH_nemesis.43.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_nemesis.43`](https://www.stnewhorizons.org/ai/events/STH_nemesis.43.md) <- **this event**
- depth 1: [Nemesis - Battle at \[nemesis_battle.GetName\]](https://www.stnewhorizons.org/ai/events/STH_nemesis.47.md) (`STH_nemesis.47`)
- depth 1: [Nemesis - Battle at \[nemesis_battle.GetName\]](https://www.stnewhorizons.org/ai/events/STH_nemesis.48.md) (`STH_nemesis.48`)
- depth 2: [Romulan Backup arrives](https://www.stnewhorizons.org/ai/events/STH_nemesis.49.md) (`STH_nemesis.49`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
