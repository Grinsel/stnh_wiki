# First Satellite

- **Type:** Event
- **ID:** `preftl.1000`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.1000](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.1000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** First Satellite (text key `preftl.1000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_satellite_in_orbit` ([image](https://www.stnewhorizons.org/pictures/satellite_in_orbit.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Our long-range tracking systems have detected the first launch of an artificial satellite from the surface of \[From.Capital.GetName\]. It successfully achieved orbit and marks the start of a budding space program initiated by the \[From.Capital.GetPlanetHabitat\]'s alien civilization.

After taking these first tentative steps into space, we can expect them to send manned missions and, eventually, interplanetary expeditions.

**Condition** (this text is used if):

- **The source -> The owner:**
  - Is not a Gestalt Consciousness

## Description variant 2 of 2

Several of the most successful hives on \[From.Capital.GetName\] have recently begun to send artificial satellites into orbit.

After taking these first tentative steps into space, we can expect the launch of autonomous drones, and eventually, interplanetary expeditions.

**Condition** (this text is used if):

- **The source -> The owner:**
  - Is a Gestalt Consciousness

## Options (1)

1. They are on the verge of space travel.

## Option 1 of 1: They are on the verge of space travel.

Button text key: `preftl.1000.a`

## Triggered By (1)

Events that fire this event:

- [`preftl.999`](https://www.stnewhorizons.org/ai/events/preftl.999.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 30 events linked by triggering. Chain start: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md)
- depth 1: [`preftl.999`](https://www.stnewhorizons.org/ai/events/preftl.999.md)
- depth 2: [First Satellite](https://www.stnewhorizons.org/ai/events/preftl.1000.md) (`preftl.1000`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
