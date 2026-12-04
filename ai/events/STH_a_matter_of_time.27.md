# A Matter of Time

- **Type:** Event
- **ID:** `STH_a_matter_of_time.27`
- **Listed in:** [Events > STH_a_matter_of_time](https://www.stnewhorizons.org/ai/events/groups/sth-a-matter-of-time.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_a_matter_of_time&selectedEvent=STH_a_matter_of_time.27](https://www.stnewhorizons.org/events.html?namespace=STH_a_matter_of_time&selectedEvent=STH_a_matter_of_time.27)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_a_matter_of_time` (faction: generic, category: anomaly, 20 events)
- **Title:** A Matter of Time (text key `STH_a_matter_of_time.27.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_aMatterOfTime1` ([image](https://www.stnewhorizons.org/pictures/aMatterOfTime1.webp))
- **Source file:** `STH_anomaly_a_matter_of_time.txt`

## Description

Professor \[FromFrom.GetName\] bids farewell to the crew of the \[Root.GetFleetName\], and beams back to \[FromFrom.GetHerHis\] shuttle. Several hours pass however, and the vessel does nothing until another hail is received.

'Well, this is unfortunate... the shuttle's time drive is dead. Irreparably. I'm stuck here and now I'm sure they knew I would be. A predestination paradox, I'm sure of it...'

The professor offers to provide \[FromFrom.GetHerHis\] services, but not before setting the self destruct on \[FromFrom.GetHerHis\] shuttle to prevent further contamination of the timeline.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_a_matter_of_time.27.a`

### Effects

- **The owner:**
  - **Clone a leader:**
    - Class: Scientist
    - **Target:** Root.FROMFROM

## Triggered By (1)

Events that fire this event:

- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.25.md) (`STH_a_matter_of_time.25`) - via option 1 "Understood."

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.1.md) (`STH_a_matter_of_time.1`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.1.md) (`STH_a_matter_of_time.1`)
- depth 1: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.10.md) (`STH_a_matter_of_time.10`)
- depth 2: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.25.md) (`STH_a_matter_of_time.25`)
- depth 3: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.27.md) (`STH_a_matter_of_time.27`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
