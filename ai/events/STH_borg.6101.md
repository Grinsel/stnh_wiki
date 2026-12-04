# Reactive Adaptation Engaged

- **Type:** Event
- **ID:** `STH_borg.6101`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6101](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** none in the event data; the wiki's event list names it after the localisation key `STH_borg.6101.name`
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Borg Empire: **yes**
- **For any owned fleet where:**
  - Is In Combat: **yes**
- **None of the following:**
  - **Any Situation:**
    - Is Situation Type: Assimilation Protocols

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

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

Part of a chain of 5 events linked by triggering. Chain start: [Reactive Adaptation Engaged](https://www.stnewhorizons.org/ai/events/STH_borg.6101.md) (`STH_borg.6101`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Reactive Adaptation Engaged](https://www.stnewhorizons.org/ai/events/STH_borg.6101.md) (`STH_borg.6101`) <- **this event**
- depth 1: [The Borg have adapted](https://www.stnewhorizons.org/ai/events/STH_borg.6102.md) (`STH_borg.6102`)
- depth 2: [`STH_borg.6100`](https://www.stnewhorizons.org/ai/events/STH_borg.6100.md)
- depth 2: [`STH_borg.6103`](https://www.stnewhorizons.org/ai/events/STH_borg.6103.md)
- depth 2: [`STH_borg.6104`](https://www.stnewhorizons.org/ai/events/STH_borg.6104.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
