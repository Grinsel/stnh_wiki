# Printing Press

- **Type:** Event
- **ID:** `preftl.400`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.400](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.400)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Printing Press (text key `preftl.400.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_medieval_alien_civilization` ([image](https://www.stnewhorizons.org/pictures/medieval_alien_civilization.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The \[GetPreFTLLower\] civilization of \[From.Capital.GetName\] has finished construction of several printing presses. These machines have enabled them to produce written material in great quantities, resulting in a rudimentary form of mass communication. A few leading figures within their society have done their best to stifle this innovation, but their efforts have thus far been for naught.

New ideas are rapidly spreading across the \[From.Capital.GetPlanetHabitat\] with profound societal effects.

**Condition** (this text is used if):

- **The source -> The owner:**
  - Is not a Gestalt Consciousness

## Description variant 2 of 2

The \[GetPreFTLLower\] hives of \[From.Capital.GetName\] have greatly enhanced their written communication. Machines attuned to the hive mind are now able to produce standardized records in great quantities, and historical records are no longer limited by the hive's memory.

**Condition** (this text is used if):

- **The source -> The owner:**
  - Is a Gestalt Consciousness

## Options (1)

1. A significant step.

## Option 1 of 1: A significant step.

Button text key: `preftl.400.a`

## Triggered By (1)

Events that fire this event:

- [`preftl.399`](https://www.stnewhorizons.org/ai/events/preftl.399.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 30 events linked by triggering. Chain start: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md)
- depth 1: [`preftl.399`](https://www.stnewhorizons.org/ai/events/preftl.399.md)
- depth 2: [Printing Press](https://www.stnewhorizons.org/ai/events/preftl.400.md) (`preftl.400`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
