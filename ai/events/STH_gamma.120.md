# The Quickening

- **Type:** Event
- **ID:** `STH_gamma.120`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.120](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.120)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** The Quickening (text key `STH_gamma.120.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_labourCamp` ([image](https://www.stnewhorizons.org/pictures/labour_camp.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

\[gamma_fleet_name.GetName\] has detected an M-Class planet on long range sensors which appears to support a warp capable civilisation with deposits of Dilithium and evidence of advanced mineral refinement. It is possible we maybe able to trade for some of their resources.

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - **The owner:**
    - Country flag *"gamma_missions_recalled"* is set
    - **Not:** Country flag *"gamma_mission_teplan"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"gamma_mission_teplan"*
- Remember this as target *"gamma_ship_name"*
- **The leader:**
  - Remember this as target *"gamma_leader_name"*
- **The fleet:**
  - Remember this as target *"gamma_fleet_name"*

## Options (1)

1. Set a course.

## Option 1 of 1: Set a course.

Button text key: `STH_gamma.120.a`

### Effects

- Trigger event [STH_gamma.121](https://www.stnewhorizons.org/ai/events/STH_gamma.121.md) after 20 days (random delay up to 5 days)

### Triggers events

- [The Quickening](https://www.stnewhorizons.org/ai/events/STH_gamma.121.md) (`STH_gamma.121`)

## Triggered By (9)

Events that fire this event:

- [`STH_gamma.101`](https://www.stnewhorizons.org/ai/events/STH_gamma.101.md) - via its own effects (not a specific option)
- [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md) - via its own effects (not a specific option)
- [`STH_gamma.103`](https://www.stnewhorizons.org/ai/events/STH_gamma.103.md) - via its own effects (not a specific option)
- [`STH_gamma.201`](https://www.stnewhorizons.org/ai/events/STH_gamma.201.md) - via its own effects (not a specific option)
- [`STH_gamma.202`](https://www.stnewhorizons.org/ai/events/STH_gamma.202.md) - via its own effects (not a specific option)
- [`STH_gamma.203`](https://www.stnewhorizons.org/ai/events/STH_gamma.203.md) - via its own effects (not a specific option)
- [`STH_gamma.301`](https://www.stnewhorizons.org/ai/events/STH_gamma.301.md) - via its own effects (not a specific option)
- [`STH_gamma.302`](https://www.stnewhorizons.org/ai/events/STH_gamma.302.md) - via its own effects (not a specific option)
- [`STH_gamma.303`](https://www.stnewhorizons.org/ai/events/STH_gamma.303.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [The Quickening](https://www.stnewhorizons.org/ai/events/STH_gamma.121.md) (`STH_gamma.121`) - from option 1

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [The Quickening](https://www.stnewhorizons.org/ai/events/STH_gamma.120.md) (`STH_gamma.120`) <- **this event**

## Flags set by this event

`gamma_mission_teplan`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
