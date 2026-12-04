# STH_gomtuu.1001

- **Type:** Event
- **ID:** `STH_gomtuu.1001`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.1001](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.1001)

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

- Is player-controlled
- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: more than 180
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: more than 45
- **None of these:**
  - Country flag *"sth_gomtuu_complete"* is set
  - Country flag *"sth_gomtuu_reject"* is set
  - Global flag *"gomtuu_arrived"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_gomtuu.1](https://www.stnewhorizons.org/ai/events/STH_gomtuu.1.md) after 100 days (random delay up to 50 days)

## Triggered By (1)

Events that fire this event:

- [`STH_gomtuu.1000`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.1000.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [The Tin Man Found](https://www.stnewhorizons.org/ai/events/STH_gomtuu.1.md) (`STH_gomtuu.1`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_gomtuu.1000`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.1000.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_gomtuu.1000`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.1000.md)
- depth 1: [`STH_gomtuu.1001`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.1001.md) <- **this event**
- depth 2: [The Tin Man Found](https://www.stnewhorizons.org/ai/events/STH_gomtuu.1.md) (`STH_gomtuu.1`)
- depth 3: [Race to find the Tin Man](https://www.stnewhorizons.org/ai/events/STH_gomtuu.2.md) (`STH_gomtuu.2`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
