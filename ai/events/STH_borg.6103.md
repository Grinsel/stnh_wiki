# STH_borg.6103

- **Type:** Event
- **ID:** `STH_borg.6103`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6103](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6103)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is Borg Empire: **yes**
  - **For any owned fleet where:**
    - Is In Combat: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **For every owned fleet:**
    - **Where:**
      - Is In Combat: **yes**
      - **Not:** Fleet flag *"adaptation_lockout"* is set
      - Ship class is **Military Ship**
    - Trigger event [STH_borg.6102](https://www.stnewhorizons.org/ai/events/STH_borg.6102.md)

## Triggers (1)

Events this event fires:

- [The Borg have adapted](https://www.stnewhorizons.org/ai/events/STH_borg.6102.md) (`STH_borg.6102`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Reactive Adaptation Engaged](https://www.stnewhorizons.org/ai/events/STH_borg.6101.md) (`STH_borg.6101`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Reactive Adaptation Engaged](https://www.stnewhorizons.org/ai/events/STH_borg.6101.md) (`STH_borg.6101`)
- depth 1: [The Borg have adapted](https://www.stnewhorizons.org/ai/events/STH_borg.6102.md) (`STH_borg.6102`)
- depth 2: [`STH_borg.6100`](https://www.stnewhorizons.org/ai/events/STH_borg.6100.md)
- depth 2: [`STH_borg.6103`](https://www.stnewhorizons.org/ai/events/STH_borg.6103.md) <- **this event**
- depth 2: [`STH_borg.6104`](https://www.stnewhorizons.org/ai/events/STH_borg.6104.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
