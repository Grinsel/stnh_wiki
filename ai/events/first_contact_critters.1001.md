# first_contact_critters.1001

- **Type:** Event
- **ID:** `first_contact_critters.1001`
- **Listed in:** [Events > first_contact_critters](https://www.stnewhorizons.org/ai/events/groups/first-contact-critters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=first_contact_critters&selectedEvent=first_contact_critters.1001](https://www.stnewhorizons.org/events.html?namespace=first_contact_critters&selectedEvent=first_contact_critters.1001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `first_contact_critters` (faction: generic, category: misc, 2 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `first_contact_NPC_country_types_events.txt`

## Trigger Conditions

The event can only fire if:

- The source's source exists
- **Not:** Has communications with The source's source

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The source's source:**
    - Country flag *"use_on_action_when_establishing_comms"* is set
- **Then do:**
  - Establish Communications: Fromfrom
- **Otherwise:**
  - Establish Communications No Message: Fromfrom

## Triggered By (1)

Events that fire this event:

- [`first_contact_critters.1000`](https://www.stnewhorizons.org/ai/events/first_contact_critters.1000.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [`first_contact_critters.1000`](https://www.stnewhorizons.org/ai/events/first_contact_critters.1000.md)
- depth 3: [`first_contact_critters.1001`](https://www.stnewhorizons.org/ai/events/first_contact_critters.1001.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
