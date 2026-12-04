# The Iron Age

- **Type:** Event
- **ID:** `preftl.300`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.300](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.300)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** The Iron Age (text key `preftl.300.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_medieval_alien_civilization` ([image](https://www.stnewhorizons.org/pictures/medieval_alien_civilization.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The \[GetPreFTLLower\] aliens of \[From.Capital.GetName\] have advanced sufficiently in their use of metallurgy to be considered an Iron Age civilization. The tools and weapons they make use of are becoming more effective, and the architecture of their cities has become more elaborate.

Their civilization has now spread to cover most of the \[From.Capital.GetPlanetHabitat\], and some of their largest cities are home to nearly a million individuals.

**Condition** (this text is used if):

- **The source -> The owner:**
  - Is not a Gestalt Consciousness

## Description variant 2 of 2

The \[GetPreFTLLower\] hives of \[From.Capital.GetName\] have advanced sufficiently in their use of metallurgy to be considered an Iron Age civilization. The tools and weapons they make use of are becoming more effective, and the complexity of their habitation clusters has become more elaborate.

Several distinct minds have now spread to cover most of the \[From.Capital.GetPlanetHabitat\], and some of their largest clusters are home to nearly a million drones.

**Condition** (this text is used if):

- **The source -> The owner:**
  - Is a Gestalt Consciousness

## Options (1)

1. It was bound to happen.

## Option 1 of 1: It was bound to happen.

Button text key: `preftl.300.a`

## Triggered By (1)

Events that fire this event:

- [`preftl.299`](https://www.stnewhorizons.org/ai/events/preftl.299.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 30 events linked by triggering. Chain start: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md)
- depth 1: [`preftl.299`](https://www.stnewhorizons.org/ai/events/preftl.299.md)
- depth 2: [The Iron Age](https://www.stnewhorizons.org/ai/events/preftl.300.md) (`preftl.300`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
