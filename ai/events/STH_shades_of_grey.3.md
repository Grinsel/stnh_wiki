# Members of the survey team recovering

- **Type:** Event
- **ID:** `STH_shades_of_grey.3`
- **Listed in:** [Events > STH_shades_of_grey](https://www.stnewhorizons.org/ai/events/groups/sth-shades-of-grey.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shades_of_grey&selectedEvent=STH_shades_of_grey.3](https://www.stnewhorizons.org/events.html?namespace=STH_shades_of_grey&selectedEvent=STH_shades_of_grey.3)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_shades_of_grey` (faction: generic, category: anomaly, 9 events)
- **Title:** Members of the survey team recovering (text key `STH_shades_of_grey.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_genetics` ([image](https://www.stnewhorizons.org/pictures/genetics.webp))
- **Source file:** `STH_anomaly_shades_of_grey.txt`

## Description

With help of ample supply of cordrazine the ship's medical personnel have, after several failed attempts, found a cure that not only stops the spread of the organism, but also is able to destroy it slowly. \[Root.GetLeaderName\] is expected to make a full recovery. And the scientific knowledge of our empire has increased.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"shades_of_grey_leader"*
- **The fleet:**
  - Set Event Locked: **no**

## Options (1)

1. That was a close call.

## Option 1 of 1: That was a close call.

Button text key: `STH_shades_of_grey.3.a`

### Effects

- **The leader:**
  - Gain trait: **Resilient**
- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Society Research

## Triggered By (2)

Events that fire this event:

- [`STH_shades_of_grey.2`](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.2.md) - via its own effects (not a specific option)
- [`STH_shades_of_grey.9`](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.9.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Several Members of the survey team fall ill](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.1.md) (`STH_shades_of_grey.1`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Several Members of the survey team fall ill](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.1.md) (`STH_shades_of_grey.1`)
- depth 1: [`STH_shades_of_grey.2`](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.2.md)
- depth 1: [`STH_shades_of_grey.5`](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.5.md)
- depth 1: [Several Members of the survey team fall ill](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.8.md) (`STH_shades_of_grey.8`)
- depth 2: [Members of the survey team recovering](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.3.md) (`STH_shades_of_grey.3`) <- **this event**
- depth 2: [We ran out of time](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.4.md) (`STH_shades_of_grey.4`)
- depth 2: [Our leader awakens](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.6.md) (`STH_shades_of_grey.6`)
- depth 2: [Most members of the survey team lost](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.7.md) (`STH_shades_of_grey.7`)
- depth 2: [`STH_shades_of_grey.9`](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.9.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
