# sth_start.10001

- **Type:** Event
- **ID:** `sth_start.10001`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.10001](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.10001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_start.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"game_started_day_1"*
- *Log: "sth_start.10001"*
- Set global flag *"sth_borg_cooldown_on"*

## Triggered By (1)

Events that fire this event:

- [`sth_start.10000`](https://www.stnewhorizons.org/ai/events/sth_start.10000.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`sth_start.10000`](https://www.stnewhorizons.org/ai/events/sth_start.10000.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_start.10000`](https://www.stnewhorizons.org/ai/events/sth_start.10000.md)
- depth 1: [`sth_start.10001`](https://www.stnewhorizons.org/ai/events/sth_start.10001.md) <- **this event**

## Flags set by this event

`game_started_day_1`, `sth_borg_cooldown_on`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
