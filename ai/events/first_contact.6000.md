# first_contact.6000

- **Type:** Event
- **ID:** `first_contact.6000`
- **Listed in:** [Events > first_contact](https://www.stnewhorizons.org/ai/events/groups/first-contact.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=first_contact&selectedEvent=first_contact.6000](https://www.stnewhorizons.org/events.html?namespace=first_contact&selectedEvent=first_contact.6000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `first_contact` (faction: generic, category: misc, 16 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `first_contact_events.txt`

## Trigger Conditions

The event can only fire if:

- Is a normal country
- **The source:**
  - Country type is **Primitive**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"first_contact_completed"*
- *@from = true*
- **The source:**
  - Remember this as target *"contact_empire"*
  - Set country flag *"first_contact_completed"*
  - *@root = true*
- Trigger event [action.2](https://www.stnewhorizons.org/ai/events/action.2.md)

## Triggered By (3)

Events that fire this event:

- [Is There Life Out There?](https://www.stnewhorizons.org/ai/events/preftl_operation.1026.md) (`preftl_operation.1026`) - via option 1 "Excellent."
- [Is There Life Out There?](https://www.stnewhorizons.org/ai/events/preftl_operation.1027.md) (`preftl_operation.1027`) - via option 1 "Excellent."
- [Is There Life Out There?](https://www.stnewhorizons.org/ai/events/preftl_operation.1028.md) (`preftl_operation.1028`) - via option 1 "OK"

## Triggers (1)

Events this event fires:

- [First Contact](https://www.stnewhorizons.org/ai/events/action.2.md) (`action.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Is There Life Out There?](https://www.stnewhorizons.org/ai/events/preftl_operation.1026.md) (`preftl_operation.1026`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Is There Life Out There?](https://www.stnewhorizons.org/ai/events/preftl_operation.1026.md) (`preftl_operation.1026`)
- depth 1: [`first_contact.6000`](https://www.stnewhorizons.org/ai/events/first_contact.6000.md) <- **this event**
- depth 2: [First Contact](https://www.stnewhorizons.org/ai/events/action.2.md) (`action.2`)
- depth 2: [Is There Life Out There?](https://www.stnewhorizons.org/ai/events/preftl_operation.1027.md) (`preftl_operation.1027`)
- depth 2: [Is There Life Out There?](https://www.stnewhorizons.org/ai/events/preftl_operation.1028.md) (`preftl_operation.1028`)
- depth 3: [Who Watches the Watchers?](https://www.stnewhorizons.org/ai/events/awareness.920.md) (`awareness.920`)
- depth 3: [Exposed!](https://www.stnewhorizons.org/ai/events/awareness.910.md) (`awareness.910`)
- depth 4: [`preftl.41`](https://www.stnewhorizons.org/ai/events/preftl.41.md)
- depth 4: [`awareness.900`](https://www.stnewhorizons.org/ai/events/awareness.900.md)

## Flags set by this event

`first_contact_completed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
