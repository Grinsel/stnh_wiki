# STH_borg.1006

- **Type:** Event
- **ID:** `STH_borg.1006`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.1006](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.1006)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- Is an Assimilator empire
- Is Borg Empire: **yes**
- FROM exists
- **FROM:**
  - Is a normal country

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROM:**
  - Trigger event [STH_borg.1007](https://www.stnewhorizons.org/ai/events/STH_borg.1007.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_country_destroyed`

## Triggers (1)

Events this event fires:

- [The End of the Collective](https://www.stnewhorizons.org/ai/events/STH_borg.1007.md) (`STH_borg.1007`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_borg.1006`](https://www.stnewhorizons.org/ai/events/STH_borg.1006.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg.1006`](https://www.stnewhorizons.org/ai/events/STH_borg.1006.md) <- **this event**
- depth 1: [The End of the Collective](https://www.stnewhorizons.org/ai/events/STH_borg.1007.md) (`STH_borg.1007`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
