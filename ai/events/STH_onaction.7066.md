# STH_onaction.7066

- **Type:** Event
- **ID:** `STH_onaction.7066`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7066](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7066)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_onaction_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_onaction.7065](https://www.stnewhorizons.org/ai/events/STH_onaction.7065.md) after 1 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_building_starbase_exd_0`
- `on_building_starbase_outpost`
- `on_building_starbase_starhold`

## Triggers (1)

Events this event fires:

- [`STH_onaction.7065`](https://www.stnewhorizons.org/ai/events/STH_onaction.7065.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_onaction.7066`](https://www.stnewhorizons.org/ai/events/STH_onaction.7066.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_onaction.7066`](https://www.stnewhorizons.org/ai/events/STH_onaction.7066.md) <- **this event**
- depth 1: [`STH_onaction.7065`](https://www.stnewhorizons.org/ai/events/STH_onaction.7065.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
