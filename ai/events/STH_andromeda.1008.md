# Galactic Power Surge

- **Type:** Event
- **ID:** `STH_andromeda.1008`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1008](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1008)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** Galactic Power Surge (text key `STH_andromeda.1008.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_MirrorUniverse1` ([image](https://www.stnewhorizons.org/pictures/mirrorCrisis1.webp))
- **Source file:** `STH_andromedan_events.txt`

## Description

Instruments across the \[Root.GetName\] have suddenly picked up a subspace power surge of massive proportions coming from somewhere within our galaxy. Our scientists are struggling to come up with an explanation for this event - nothing of its like has ever been recorded.

The exact origin point of this sudden power surge has yet to be identified, but we are still in the process of analyzing the available data.

## Options (1)

1. Keep at it.

## Option 1 of 1: Keep at it.

Button text key: `STH_andromeda.1008.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_andromeda.1009](https://www.stnewhorizons.org/ai/events/STH_andromeda.1009.md) after 30 days

### Triggers events

- [Andromedan Invasion](https://www.stnewhorizons.org/ai/events/STH_andromeda.1009.md) (`STH_andromeda.1009`)

## Triggered By (1)

Events that fire this event:

- [The Invasion Begins](https://www.stnewhorizons.org/ai/events/STH_andromeda.11.md) (`STH_andromeda.11`) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Andromedan Invasion](https://www.stnewhorizons.org/ai/events/STH_andromeda.1009.md) (`STH_andromeda.1009`) - from option 1

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`)
- depth 1: [\[andromeda_pre_planet_2.GetName\] destroyed by attackers](https://www.stnewhorizons.org/ai/events/STH_andromeda.4.md) (`STH_andromeda.4`)
- depth 2: [Incoming hail from Starfleet?](https://www.stnewhorizons.org/ai/events/STH_andromeda.8.md) (`STH_andromeda.8`)
- depth 3: [The Invasion Begins](https://www.stnewhorizons.org/ai/events/STH_andromeda.11.md) (`STH_andromeda.11`)
- depth 4: [Galactic Power Surge](https://www.stnewhorizons.org/ai/events/STH_andromeda.1008.md) (`STH_andromeda.1008`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
