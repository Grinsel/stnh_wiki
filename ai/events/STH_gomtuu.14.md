# STH_gomtuu.14

- **Type:** Event
- **ID:** `STH_gomtuu.14`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.14](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.14)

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
  - Country flag *"Gomtuu_nau_pirates2"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_gomtuu.14 - Pirates Destroyed"*
- **If the following is true:**
  - Country flag *"sth_gomtuu_visit"* is set
  - **Not:** Country flag *"sth_gomtuu_betrayed_2"* is set
- **Then do:**
  - Trigger event [STH_gomtuu.17](https://www.stnewhorizons.org/ai/events/STH_gomtuu.17.md) after 10 days (random delay up to 5 days)
- **If the following is true:**
  - Country flag *"sth_gomtuu_visit"* is set
  - Country flag *"sth_gomtuu_betrayed_2"* is set
- **Then do:**
  - *Log: "STH_gomtuu.14 - sth_gomtuu_betrayed_2"*
  - Trigger event [STH_gomtuu.17](https://www.stnewhorizons.org/ai/events/STH_gomtuu.17.md) after 10 days (random delay up to 5 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [Pirates defeated](https://www.stnewhorizons.org/ai/events/STH_gomtuu.17.md) (`STH_gomtuu.17`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md)
- depth 1: [Tin Man found safe](https://www.stnewhorizons.org/ai/events/STH_gomtuu.8.md) (`STH_gomtuu.8`)
- depth 2: [Gomtuu seeks revenge](https://www.stnewhorizons.org/ai/events/STH_gomtuu.19.md) (`STH_gomtuu.19`)
- depth 3: [Pirates defeated](https://www.stnewhorizons.org/ai/events/STH_gomtuu.17.md) (`STH_gomtuu.17`)
- depth 4: [`STH_gomtuu.14`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.14.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
