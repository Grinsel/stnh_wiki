# Children of Time

- **Type:** Event
- **ID:** `STH_gamma.310`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.310](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.310)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** Children of Time (text key `STH_gamma.310.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_childrenOfTime` ([image](https://www.stnewhorizons.org/pictures/childrenOfTime.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

The Chief Science Officer of the \[gamma_ship_name.GetName\] has identified a planet of note in a nearby system. Deciding this mission only required the use of a single ship \[gamma_leader_name.GetName\] directs their ship to investigate the mysterious planet, whilst any remaining ships continue to survey a local stellar cluster.

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - **The owner:**
    - Country flag *"gamma_missions_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"gamma_mission_quantumbubble"*
- Remember this as target *"gamma_ship_name"*
- **The leader:**
  - Remember this as target *"gamma_leader_name"*
- **The fleet:**
  - Remember this as target *"gamma_fleet_name"*

## Options (1)

1. Investigate the planet.

## Option 1 of 1: Investigate the planet.

Button text key: `STH_gamma.310.a`

### Effects

- Trigger event [STH_gamma.311](https://www.stnewhorizons.org/ai/events/STH_gamma.311.md) (random delay up to 10 days)

### Triggers events

- [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.311.md) (`STH_gamma.311`)

## Triggered By (3)

Events that fire this event:

- [`STH_gamma.301`](https://www.stnewhorizons.org/ai/events/STH_gamma.301.md) - via its own effects (not a specific option)
- [`STH_gamma.302`](https://www.stnewhorizons.org/ai/events/STH_gamma.302.md) - via its own effects (not a specific option)
- [`STH_gamma.303`](https://www.stnewhorizons.org/ai/events/STH_gamma.303.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.311.md) (`STH_gamma.311`) - from option 1

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`)
- depth 3: [`STH_gamma.301`](https://www.stnewhorizons.org/ai/events/STH_gamma.301.md)
- depth 4: [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.310.md) (`STH_gamma.310`) <- **this event**

## Flags set by this event

`gamma_mission_quantumbubble`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
