# Radio Signals

- **Type:** Event
- **ID:** `preftl.800`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.800](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.800)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Radio Signals (text key `preftl.800.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_medieval_alien_civilization` ([image](https://www.stnewhorizons.org/pictures/medieval_alien_civilization.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Our detection instruments have, for the first time, picked up radio signals emanating from \[From.Capital.GetName\] - the industrialized alien civilization has evidently begun experimenting with wireless transmissions.

Elsewhere on the \[From.Capital.GetPlanetHabitat\], reports have come in detailing the launch of basic aircraft. Barring some unforeseen development, this civilization's technological progress will continue at a rapid pace.

**Condition** (this text is used if):

- **The source -> The owner:**
  - Is not a Gestalt Consciousness

## Description variant 2 of 2

For the first time we have picked up radio signals emanating from \[From.Capital.GetName\] - the industrialized hives there have begun to experiment with wireless transmissions.

Some clusters have even begun to launch basic aircraft. Barring some unforeseen development, this civilization's technological progress will continue at a rapid pace.

**Condition** (this text is used if):

- **The source -> The owner:**
  - Is a Gestalt Consciousness

## Options (1)

1. We need to monitor these signals.

## Option 1 of 1: We need to monitor these signals.

Button text key: `preftl.800.a`

## Triggered By (1)

Events that fire this event:

- [`preftl.799`](https://www.stnewhorizons.org/ai/events/preftl.799.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 30 events linked by triggering. Chain start: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md)
- depth 1: [`preftl.799`](https://www.stnewhorizons.org/ai/events/preftl.799.md)
- depth 2: [Radio Signals](https://www.stnewhorizons.org/ai/events/preftl.800.md) (`preftl.800`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
