# Children of Time

- **Type:** Event
- **ID:** `STH_gamma.313`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.313](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.313)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** Children of Time (text key `STH_gamma.313.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_childrenOfTime` ([image](https://www.stnewhorizons.org/pictures/childrenOfTime.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

As \[gamma_leader_name.GetName\] sits in the command chair readying the ship for departure following the shield modification agreed on the planet below a last minute adjustment is sent in from an unknown source. Presenting the Captain with a choice between the original plan and this last minute change.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"gamma_ship_name"*
- **The leader:**
  - Remember this as target *"gamma_leader_name"*
- **The fleet:**
  - Remember this as target *"gamma_fleet_name"*

## Options (2)

1. Accept the change.
2. Stick to the original plan.

## Option 1 of 2: Accept the change.

Button text key: `STH_gamma.313.a`

### Effects

- Trigger event [STH_gamma.314](https://www.stnewhorizons.org/ai/events/STH_gamma.314.md) (random delay up to 3 days)

### Triggers events

- [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.314.md) (`STH_gamma.314`)

## Option 2 of 2: Stick to the original plan.

Button text key: `STH_gamma.313.b`

### Effects

- Trigger event [STH_gamma.315](https://www.stnewhorizons.org/ai/events/STH_gamma.315.md) (random delay up to 3 days)

### Triggers events

- [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.315.md) (`STH_gamma.315`)

## Triggered By (1)

Events that fire this event:

- [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.312.md) (`STH_gamma.312`) - via option 1 "Accept the plan and return home."

## Triggers (2)

Events this event fires:

- [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.314.md) (`STH_gamma.314`) - from option 1
- [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.315.md) (`STH_gamma.315`) - from option 2

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`)
- depth 3: [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)
- depth 4: [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.314.md) (`STH_gamma.314`)
- depth 5: [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.313.md) (`STH_gamma.313`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
