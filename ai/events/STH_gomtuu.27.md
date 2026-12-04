# STH_gomtuu.27

- **Type:** Event
- **ID:** `STH_gomtuu.27`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.27](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.27)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gomtuu` (faction: generic, category: misc, 34 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_gomtuu_events.txt`

## Trigger Conditions

The event can only fire if:

- The source exists
- **The source:**
  - Country flag *"gomtuu_worship_pirate_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_gomtuu.27 - Pirates 3 Destroyed"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"sth_gomtuu_visit"* is set
  - Trigger event [STH_gomtuu.28](https://www.stnewhorizons.org/ai/events/STH_gomtuu.28.md) after 10 days (random delay up to 5 days)
- **The source:**
  - Destroy country: yes

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [Pirates defeated](https://www.stnewhorizons.org/ai/events/STH_gomtuu.28.md) (`STH_gomtuu.28`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_gomtuu.27`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.27.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_gomtuu.27`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.27.md) <- **this event**
- depth 1: [Pirates defeated](https://www.stnewhorizons.org/ai/events/STH_gomtuu.28.md) (`STH_gomtuu.28`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
