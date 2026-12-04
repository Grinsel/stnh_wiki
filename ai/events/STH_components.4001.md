# \[escape_pod_leader.GetName\] rescued from the destruction of \[destroyed_escape_pod_ship.GetName\]

- **Type:** Event
- **ID:** `STH_components.4001`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.4001](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.4001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** \[escape_pod_leader.GetName\] rescued from the destruction of \[destroyed_escape_pod_ship.GetName\] (text key `STH_components.4001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_escapePods` ([image](https://www.stnewhorizons.org/pictures/escapePods.webp))
- **Source file:** `STH_component_events.txt`

## Description

The destruction of \[destroyed_escape_pod_ship.GetName\] was a tragic loss to the \[Root.GetName\] navy, however, multiple escape pods have been found amongst the wreckage of the ship including one containing the commanding officer \[escape_pod_leader.GetName\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"escape_pod_leader"* is set
  - Remember this as target *"escape_pod_leader"*

## Options (1)

1. Retrieve that Escape Pod.

## Option 1 of 1: Retrieve that Escape Pod.

Button text key: `STH_components.4001.a`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"escape_pod_leader"* is set
  - +50 Add Experience

## Triggered By (1)

Events that fire this event:

- [`STH_components.4000`](https://www.stnewhorizons.org/ai/events/STH_components.4000.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_components.4000`](https://www.stnewhorizons.org/ai/events/STH_components.4000.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_components.4000`](https://www.stnewhorizons.org/ai/events/STH_components.4000.md)
- depth 1: [\[escape_pod_leader.GetName\] rescued from the destruction of \[destroyed_escape_pod_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_components.4001.md) (`STH_components.4001`) <- **this event**
- depth 1: [\[FROMFROMFROM.GetName\] destroyed with no survivors](https://www.stnewhorizons.org/ai/events/STH_components.4002.md) (`STH_components.4002`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
