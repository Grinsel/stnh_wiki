# awareness.900

- **Type:** Event
- **ID:** `awareness.900`
- **Listed in:** [Events > awareness](groups/awareness.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=awareness&selectedEvent=awareness.900](https://www.stnewhorizons.org/events.html?namespace=awareness&selectedEvent=awareness.900)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `awareness` (faction: generic, category: war, 13 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `pre_ftl_awareness_events.txt`

## Trigger Conditions

The event can only fire if:

- Country type is **Primitive**
- Current Awareness Level: Full
- **None of these:**
  - Country flag *"pre_ftl_being_invaded"* is set
  - Country flag *"first_contact_completed"* is set
  - *@from = true*
- **The capital planet:**
  - Has Observation Outpost: **yes**
  - **Observation Outpost Owner:**
    - Is the same as The source

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"contact_empire"*
- Set country flag *"reached_full_awareness_once"*
- Set country flag *"first_contact_completed"*
- *@from = true*
- **The source:**
  - Trigger event [awareness.910](awareness.910.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_awareness_level_increase`

## Triggers (1)

Events this event fires:

- [Exposed!](awareness.910.md) (`awareness.910`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Is There Life Out There?](preftl_operation.1026.md) (`preftl_operation.1026`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Is There Life Out There?](preftl_operation.1026.md) (`preftl_operation.1026`)
- depth 1: [`first_contact.6000`](first_contact.6000.md)
- depth 2: [First Contact](action.2.md) (`action.2`)
- depth 2: [Is There Life Out There?](preftl_operation.1027.md) (`preftl_operation.1027`)
- depth 2: [Is There Life Out There?](preftl_operation.1028.md) (`preftl_operation.1028`)
- depth 3: [Who Watches the Watchers?](awareness.920.md) (`awareness.920`)
- depth 3: [Exposed!](awareness.910.md) (`awareness.910`)
- depth 4: [`preftl.41`](preftl.41.md)
- depth 4: [`awareness.900`](awareness.900.md) <- **this event**

## Flags set by this event

`first_contact_completed`, `reached_full_awareness_once`

---

[Events index](index.md) | [All areas](../index.md)
