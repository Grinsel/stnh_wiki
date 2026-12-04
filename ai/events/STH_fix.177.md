# STH_fix.177

- **Type:** Event
- **ID:** `STH_fix.177`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.177](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.177)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_fixes.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"deep_space_nine_fleet"* is set
  - **Pick a random owned ship:**
    - Trigger event [STH_components.4004](https://www.stnewhorizons.org/ai/events/STH_components.4004.md) after 10 days

## Triggers (1)

Events this event fires:

- [`STH_components.4004`](https://www.stnewhorizons.org/ai/events/STH_components.4004.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_components.4003`](https://www.stnewhorizons.org/ai/events/STH_components.4003.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_components.4003`](https://www.stnewhorizons.org/ai/events/STH_components.4003.md)
- depth 1: [`STH_components.4004`](https://www.stnewhorizons.org/ai/events/STH_components.4004.md)
- depth 2: [`STH_fix.177`](https://www.stnewhorizons.org/ai/events/STH_fix.177.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
