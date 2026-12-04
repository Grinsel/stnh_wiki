# Bronze Age Civilization Appears

- **Type:** Event
- **ID:** `preftl.200`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.200](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Bronze Age Civilization Appears (text key `preftl.200.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_alien_cavemen` ([image](https://www.stnewhorizons.org/pictures/alien_cavemen.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The \[GetPreFTLLower\] aliens on \[From.Capital.GetName\] have recently advanced beyond the Neolithic Era and into the equivalent of an early Bronze Age. Metalworking is widespread, and the first written languages have appeared. Cities and larger communities are taking shape, and the aliens have now spread across a significant portion of the \[From.Capital.GetPlanetHabitat\]'s surface.

**Condition** (this text is used if):

- **The source -> The owner:**
  - Is not a Gestalt Consciousness

## Description variant 2 of 2

The \[GetPreFTLLower\] hives on \[From.Capital.GetName\] have recently advanced to the equivalent of an early Bronze Age. Metalworking is widespread, and written forms of communication have appeared. Various clusters have spread across the \[From.Capital.GetPlanetHabitat\], each dominated by a single mind.

**Condition** (this text is used if):

- **The source -> The owner:**
  - Is a Gestalt Consciousness

## Options (1)

1. We are witnessing the birth of a new culture.

## Option 1 of 1: We are witnessing the birth of a new culture.

Button text key: `preftl.200.a`

## Triggered By (1)

Events that fire this event:

- [`preftl.199`](https://www.stnewhorizons.org/ai/events/preftl.199.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 30 events linked by triggering. Chain start: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md)
- depth 1: [`preftl.199`](https://www.stnewhorizons.org/ai/events/preftl.199.md)
- depth 2: [Bronze Age Civilization Appears](https://www.stnewhorizons.org/ai/events/preftl.200.md) (`preftl.200`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
