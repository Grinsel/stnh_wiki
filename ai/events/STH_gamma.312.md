# Children of Time

- **Type:** Event
- **ID:** `STH_gamma.312`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.312](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.312)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** Children of Time (text key `STH_gamma.312.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_childrenOfTime` ([image](https://www.stnewhorizons.org/pictures/childrenOfTime.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

The crew beam to the planet's surface and come face to face with a small colony of races all found within the \[Root.GetName\]. The colony leader confirms that they are the descendants of \[gamma_ship_name.GetName\] which was thrust back in time when they attempted to leave the planet's orbit. The crew are reassured that their descendants have a plan that will ensure the survival of their colony and allow \[gamma_leader_name.GetName\] and their crew to return home.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"gamma_ship_name"*
- **The leader:**
  - Remember this as target *"gamma_leader_name"*
- **The fleet:**
  - Remember this as target *"gamma_fleet_name"*

## Options (1)

1. Accept the plan and return home.

## Option 1 of 1: Accept the plan and return home.

Button text key: `STH_gamma.312.a`

### Effects

- Trigger event [STH_gamma.313](https://www.stnewhorizons.org/ai/events/STH_gamma.313.md) (random delay up to 3 days)

### Triggers events

- [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.313.md) (`STH_gamma.313`)

## Triggered By (1)

Events that fire this event:

- [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.311.md) (`STH_gamma.311`) - via option 1 "Investigate the planet."

## Triggers (1)

Events this event fires:

- [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.313.md) (`STH_gamma.313`) - from option 1

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`)
- depth 3: [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)
- depth 4: [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.314.md) (`STH_gamma.314`)
- depth 5: [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.313.md) (`STH_gamma.313`)
- depth 6: [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.312.md) (`STH_gamma.312`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
