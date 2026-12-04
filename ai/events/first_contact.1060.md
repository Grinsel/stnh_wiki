# First Contact Protocols

- **Type:** Event
- **ID:** `first_contact.1060`
- **Listed in:** [Events > first_contact](https://www.stnewhorizons.org/ai/events/groups/first-contact.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=first_contact&selectedEvent=first_contact.1060](https://www.stnewhorizons.org/events.html?namespace=first_contact&selectedEvent=first_contact.1060)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `first_contact` (faction: generic, category: misc, 16 events)
- **Title:** none in the event data; the wiki's event list names it after the localisation key `first_contact.1060.name`
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `first_contact_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"first_contact_protocol_event_happened"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"first_contact_protocol_event_happened"*
- Trigger event [first_contact.1061](https://www.stnewhorizons.org/ai/events/first_contact.1061.md)

## Triggers (1)

Events this event fires:

- [First Contact Protocols](https://www.stnewhorizons.org/ai/events/first_contact.1061.md) (`first_contact.1061`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [First Contact Protocols](https://www.stnewhorizons.org/ai/events/first_contact.1060.md) (`first_contact.1060`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [First Contact Protocols](https://www.stnewhorizons.org/ai/events/first_contact.1060.md) (`first_contact.1060`) <- **this event**
- depth 1: [First Contact Protocols](https://www.stnewhorizons.org/ai/events/first_contact.1061.md) (`first_contact.1061`)

## Flags set by this event

`first_contact_protocol_event_happened`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
