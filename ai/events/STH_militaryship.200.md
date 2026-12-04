# STH_militaryship.200

- **Type:** Event
- **ID:** `STH_militaryship.200`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.200](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_military_ship_events.txt`

## Trigger Conditions

The event can only fire if:

- Is not an Assimilator
- Is Infester: **no**
- Is a normal country
- Is player-controlled
- **The source:**
  - **Not:** Country type is **Primitive**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this as target *"second_contact_country"*
  - **The owner:**
    - Set country flag *"second_contact_country"*
- **If the following is true:**
  - Has Established Contact: Event Target:Second Contact Country
- **Then do:**
  - Trigger event [STH_militaryship.201](https://www.stnewhorizons.org/ai/events/STH_militaryship.201.md) after 5 days (random delay up to 15 days)
- **Otherwise:**
  - Trigger event [STH_militaryship.200](https://www.stnewhorizons.org/ai/events/STH_militaryship.200.md) after 70 days (random delay up to 15 days)

## Triggered By (2)

Events that fire this event:

- [Communications Established](https://www.stnewhorizons.org/ai/events/action.11.md) (`action.11`) - via option 1 "Excellent."
- [`STH_militaryship.200`](https://www.stnewhorizons.org/ai/events/STH_militaryship.200.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [`STH_militaryship.200`](https://www.stnewhorizons.org/ai/events/STH_militaryship.200.md) - from the event's own effects (not a specific option)
- [Second Contact Mission](https://www.stnewhorizons.org/ai/events/STH_militaryship.201.md) (`STH_militaryship.201`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [Communications Established](https://www.stnewhorizons.org/ai/events/action.11.md) (`action.11`)
- depth 3: [`STH_militaryship.200`](https://www.stnewhorizons.org/ai/events/STH_militaryship.200.md) <- **this event**

## Flags set by this event

`second_contact_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
