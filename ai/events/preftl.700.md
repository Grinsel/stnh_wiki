# An Industrial Revolution

- **Type:** Event
- **ID:** `preftl.700`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.700](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.700)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** An Industrial Revolution (text key `preftl.700.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_medieval_alien_civilization` ([image](https://www.stnewhorizons.org/pictures/medieval_alien_civilization.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The \[GetPreFTLLower\] civilization on \[From.Capital.GetName\] has entered a new era of its history, having developed into a fully industrialized society.

The dramatic effects of this revolution can be seen across the \[From.Capital.GetPlanetHabitat\] - factories have sprung up everywhere, new medicines have resulted in increased population growth and scientific innovations are appearing with increasing regularity.

**Condition** (this text is used if):

- **The source -> The owner:**
  - Is not a Gestalt Consciousness

## Description variant 2 of 2

The \[GetPreFTLLower\] hives on \[From.Capital.GetName\] have entered a new era of their history, having developed into several fully industrialized clusters.

The dramatic effects of this revolution can be seen across the \[From.Capital.GetPlanetHabitat\] - autonomous factories have sprung up everywhere, improved living standards have increased drone production, and scientific innovations are appearing with increasing regularity.

**Condition** (this text is used if):

- **The source -> The owner:**
  - Is a Gestalt Consciousness

## Options (1)

1. Continue surveillance efforts.

## Option 1 of 1: Continue surveillance efforts.

Button text key: `preftl.700.a`

## Triggered By (1)

Events that fire this event:

- [`preftl.699`](https://www.stnewhorizons.org/ai/events/preftl.699.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 30 events linked by triggering. Chain start: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md)
- depth 1: [`preftl.699`](https://www.stnewhorizons.org/ai/events/preftl.699.md)
- depth 2: [An Industrial Revolution](https://www.stnewhorizons.org/ai/events/preftl.700.md) (`preftl.700`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
