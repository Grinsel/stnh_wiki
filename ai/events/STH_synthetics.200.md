# Machine Invasions Begins

- **Type:** Event
- **ID:** `STH_synthetics.200`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.200](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** Machine Invasions Begins (text key `STH_synthetics.200.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_synthAttack` ([image](https://www.stnewhorizons.org/pictures/synth_attack.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

The synthetic invasion has begun, the old machines have returned to seek revenge against all organic life across the galaxy. They have claimed the Coppelius system as their own, but they will wage their war against all life.

The Zhat Vash claimed this was the end of days, only time will tell if this is true.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Every Playable Country:**
  - **Where:**
    - Has communications with Target "synthetic revolution country"
    - **Not:** Is the same as Target "synthetic revolution country"
  - Trigger event [STH_synthetics.206](https://www.stnewhorizons.org/ai/events/STH_synthetics.206.md)
- Trigger event [STH_synthetics.201](https://www.stnewhorizons.org/ai/events/STH_synthetics.201.md)

### Triggers events

- [Machine Invasions Begins](https://www.stnewhorizons.org/ai/events/STH_synthetics.201.md) (`STH_synthetics.201`)
- [Machine Invasions Begins](https://www.stnewhorizons.org/ai/events/STH_synthetics.206.md) (`STH_synthetics.206`)

## Triggered By (1)

Events that fire this event:

- [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) (`STH_synthetics.103`) - via option 1 "Understood."

## Triggers (2)

Events this event fires:

- [Machine Invasions Begins](https://www.stnewhorizons.org/ai/events/STH_synthetics.201.md) (`STH_synthetics.201`) - from option 1
- [Machine Invasions Begins](https://www.stnewhorizons.org/ai/events/STH_synthetics.206.md) (`STH_synthetics.206`) - from option 1

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`)
- depth 1: [\[From.GetName\] Rejects the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.119.md) (`theFederation.119`)
- depth 2: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.1170.md) (`theFederation.1170`)
- depth 3: [\[From.GetName\] Joins the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.1171.md) (`theFederation.1171`)
- depth 4: [Federation Membership](https://www.stnewhorizons.org/ai/events/STH_observation.600.md) (`STH_observation.600`)
- depth 5: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1010.md) (`theFederation.1010`)
- depth 6: [The revolution ends](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) (`STH_synthetics.55`)
- depth 7: [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) (`STH_synthetics.103`)
- depth 8: [Machine Invasions Begins](https://www.stnewhorizons.org/ai/events/STH_synthetics.200.md) (`STH_synthetics.200`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
