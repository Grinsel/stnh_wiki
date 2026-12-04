# STH_borg.6104

- **Type:** Event
- **ID:** `STH_borg.6104`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6104](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6104)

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

- The source (3rd level) exists
- Is Borg Empire: **no**
- **The source:**
  - Is Borg Empire: **yes**
- **The source (3rd level):**
  - Is In Combat: **yes**
  - Ship class is **Military Ship**
  - **Not:** Fleet flag *"adaptation_lockout"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source (3rd level):**
  - Trigger event [STH_borg.6102](https://www.stnewhorizons.org/ai/events/STH_borg.6102.md) after 1 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_battle`

## Triggers (1)

Events this event fires:

- [The Borg have adapted](https://www.stnewhorizons.org/ai/events/STH_borg.6102.md) (`STH_borg.6102`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Reactive Adaptation Engaged](https://www.stnewhorizons.org/ai/events/STH_borg.6101.md) (`STH_borg.6101`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Reactive Adaptation Engaged](https://www.stnewhorizons.org/ai/events/STH_borg.6101.md) (`STH_borg.6101`)
- depth 1: [The Borg have adapted](https://www.stnewhorizons.org/ai/events/STH_borg.6102.md) (`STH_borg.6102`)
- depth 2: [`STH_borg.6100`](https://www.stnewhorizons.org/ai/events/STH_borg.6100.md)
- depth 2: [`STH_borg.6103`](https://www.stnewhorizons.org/ai/events/STH_borg.6103.md)
- depth 2: [`STH_borg.6104`](https://www.stnewhorizons.org/ai/events/STH_borg.6104.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
