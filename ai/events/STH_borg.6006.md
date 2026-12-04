# Assimilation target destroyed

- **Type:** Event
- **ID:** `STH_borg.6006`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6006](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6006)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** Assimilation target destroyed (text key `STH_borg.6006.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_space_debris` ([image](https://www.stnewhorizons.org/pictures/space_debris.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

Despite the destruction of the target, our drones managed to obtain a number of valuable materials that can be used to service the Collective.

## Trigger Conditions

The event can only fire if:

- Is Borg Empire: **yes**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_borg.6006.a`

### Effects

- Gain Minerals +100, Alloys +200, Trained Officers +50
- **Gain monthly resources (scaled):**
  - Resource: Engineering Research
  - `value = 1`
  - `min = 200`
  - `max = 200`

## Triggered By (1)

Events that fire this event:

- [Borg presence detected on our ship](https://www.stnewhorizons.org/ai/events/STH_borg.6201.md) (`STH_borg.6201`) - via option 1 "Initiate the self destruct sequence."

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [`STH_borg.6200`](https://www.stnewhorizons.org/ai/events/STH_borg.6200.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg.6200`](https://www.stnewhorizons.org/ai/events/STH_borg.6200.md)
- depth 1: [Borg presence detected on our ship](https://www.stnewhorizons.org/ai/events/STH_borg.6201.md) (`STH_borg.6201`)
- depth 2: [Assimilation target destroyed](https://www.stnewhorizons.org/ai/events/STH_borg.6006.md) (`STH_borg.6006`) <- **this event**
- depth 2: [Assimilation Protocol Engaged](https://www.stnewhorizons.org/ai/events/STH_borg.6203.md) (`STH_borg.6203`)
- depth 2: [Ship repelled Borg invasion](https://www.stnewhorizons.org/ai/events/STH_borg.6206.md) (`STH_borg.6206`)
- depth 2: [Assimilation target lost](https://www.stnewhorizons.org/ai/events/STH_borg.6207.md) (`STH_borg.6207`)
- depth 2: [`STH_borg.6208`](https://www.stnewhorizons.org/ai/events/STH_borg.6208.md)
- depth 3: [Ship lost to the Borg Collective](https://www.stnewhorizons.org/ai/events/STH_borg.6205.md) (`STH_borg.6205`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
