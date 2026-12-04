# shroud.5045

- **Type:** Event
- **ID:** `shroud.5045`
- **Listed in:** [Events > shroud](https://www.stnewhorizons.org/ai/events/groups/shroud.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=shroud&selectedEvent=shroud.5045](https://www.stnewhorizons.org/events.html?namespace=shroud&selectedEvent=shroud.5045)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `shroud` (faction: generic, category: misc, 13 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `shroud_events.txt`

## Trigger Conditions

The event can only fire if:

- **The source's source:**
  - Is From Proxy War: **yes**
  - **Instigator:**
    - Is Secret Societies Empire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source -> Instigator:**
  - Trigger event [shroud.5040](https://www.stnewhorizons.org/ai/events/shroud.5040.md)

## Triggers (1)

Events this event fires:

- [`shroud.5040`](https://www.stnewhorizons.org/ai/events/shroud.5040.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`shroud.5045`](https://www.stnewhorizons.org/ai/events/shroud.5045.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`shroud.5045`](https://www.stnewhorizons.org/ai/events/shroud.5045.md) <- **this event**
- depth 1: [`shroud.5040`](https://www.stnewhorizons.org/ai/events/shroud.5040.md)
- depth 2: [`shroud.5046`](https://www.stnewhorizons.org/ai/events/shroud.5046.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
