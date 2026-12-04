# utopia.2557

- **Type:** Event
- **ID:** `utopia.2557`
- **Listed in:** [Events > utopia](https://www.stnewhorizons.org/ai/events/groups/utopia.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=utopia&selectedEvent=utopia.2557](https://www.stnewhorizons.org/events.html?namespace=utopia&selectedEvent=utopia.2557)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `utopia` (faction: generic, category: misc, 102 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `utopia_on_action_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Trigger event [utopia.2558](https://www.stnewhorizons.org/ai/events/utopia.2558.md)

## Triggered By (1)

Events that fire this event:

- [The Synthetic Age](https://www.stnewhorizons.org/ai/events/utopia.2551.md) (`utopia.2551`) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/utopia.2558.md) (`utopia.2558`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [The Synthetic Age](https://www.stnewhorizons.org/ai/events/utopia.2551.md) (`utopia.2551`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Synthetic Age](https://www.stnewhorizons.org/ai/events/utopia.2551.md) (`utopia.2551`)
- depth 1: [Synthetic Transformation](https://www.stnewhorizons.org/ai/events/utopia.2555.md) (`utopia.2555`)
- depth 1: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/utopia.2556.md) (`utopia.2556`)
- depth 1: [`utopia.2557`](https://www.stnewhorizons.org/ai/events/utopia.2557.md) <- **this event**
- depth 2: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/utopia.2558.md) (`utopia.2558`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
