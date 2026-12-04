# STH_gomtuu.1000

- **Type:** Event
- **ID:** `STH_gomtuu.1000`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.1000](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.1000)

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

- Is a normal country
- Is player-controlled
- **Not:** Country flag *"the_borg_collective"* is set
- **Not:** Is not a Machine Empire

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_gomtuu.1001](https://www.stnewhorizons.org/ai/events/STH_gomtuu.1001.md) after 43200 days
- Set country flag *"gomtuu_on_route"*

## Triggers (1)

Events this event fires:

- [`STH_gomtuu.1001`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.1001.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_gomtuu.1000`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.1000.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_gomtuu.1000`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.1000.md) <- **this event**
- depth 1: [`STH_gomtuu.1001`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.1001.md)
- depth 2: [The Tin Man Found](https://www.stnewhorizons.org/ai/events/STH_gomtuu.1.md) (`STH_gomtuu.1`)
- depth 3: [Race to find the Tin Man](https://www.stnewhorizons.org/ai/events/STH_gomtuu.2.md) (`STH_gomtuu.2`)

## Flags set by this event

`gomtuu_on_route`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
