# first_contact.1050

- **Type:** Event
- **ID:** `first_contact.1050`
- **Listed in:** [Events > first_contact](https://www.stnewhorizons.org/ai/events/groups/first-contact.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=first_contact&selectedEvent=first_contact.1050](https://www.stnewhorizons.org/events.html?namespace=first_contact&selectedEvent=first_contact.1050)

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

- **The source:**
  - Is a normal country
  - Is not an Assimilator
  - Is Undine Empire: **no**
- Country flag *"first_contact_completed"* is set
- *@from = true*

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Trigger event [action.13](https://www.stnewhorizons.org/ai/events/action.13.md)
  - Remember this as target *"contact_empire"*
- Trigger event [action.1](https://www.stnewhorizons.org/ai/events/action.1.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_post_communications_established`

## Triggers (2)

Events this event fires:

- [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`) - from the event's own effects (not a specific option)
- [Communications Established](https://www.stnewhorizons.org/ai/events/action.13.md) (`action.13`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [`first_contact.1050`](https://www.stnewhorizons.org/ai/events/first_contact.1050.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
