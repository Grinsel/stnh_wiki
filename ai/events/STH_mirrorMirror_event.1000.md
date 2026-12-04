# STH_mirrorMirror_event.1000

- **Type:** Event
- **ID:** `STH_mirrorMirror_event.1000`
- **Listed in:** [Events > STH_mirrorMirror_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirrormirror-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirrorMirror_event&selectedEvent=STH_mirrorMirror_event.1000](https://www.stnewhorizons.org/events.html?namespace=STH_mirrorMirror_event&selectedEvent=STH_mirrorMirror_event.1000)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_mirrorMirror_event` (faction: mirror, category: anomaly, 18 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_anomaly_mirrorMirror.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **From:**
  - Remember this as target *"mirrorPlanet"*
- **The owner:**
  - **IF:**
    - **Where:**
      - Pacifist Country Traditions: OR Egalitarian Country Traditions:
    - **The previous scope:**
      - Trigger event [STH_mirrorMirror_event.1](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1.md)
  - **IF:**
    - **Where:**
      - **None of these:**
        - Pacifist Country Traditions: **yes**
        - Egalitarian Country Traditions: **yes**
    - **The previous scope:**
      - Trigger event [STH_mirrorMirror_event.10](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.10.md)

## Triggers (2)

Events this event fires:

- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1.md) (`STH_mirrorMirror_event.1`) - from the event's own effects (not a specific option)
- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.10.md) (`STH_mirrorMirror_event.10`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [`STH_mirrorMirror_event.1000`](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1000.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_mirrorMirror_event.1000`](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1000.md) <- **this event**
- depth 1: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1.md) (`STH_mirrorMirror_event.1`)
- depth 1: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.10.md) (`STH_mirrorMirror_event.10`)
- depth 2: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.2.md) (`STH_mirrorMirror_event.2`)
- depth 2: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.3.md) (`STH_mirrorMirror_event.3`)
- depth 2: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.4.md) (`STH_mirrorMirror_event.4`)
- depth 2: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.11.md) (`STH_mirrorMirror_event.11`)
- depth 2: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.12.md) (`STH_mirrorMirror_event.12`)
- depth 2: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.13.md) (`STH_mirrorMirror_event.13`)
- depth 3: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.5.md) (`STH_mirrorMirror_event.5`)
- depth 3: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.6.md) (`STH_mirrorMirror_event.6`)
- depth 3: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.7.md) (`STH_mirrorMirror_event.7`)
- depth 3: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.8.md) (`STH_mirrorMirror_event.8`)
- depth 3: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.14.md) (`STH_mirrorMirror_event.14`)
- depth 3: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.15.md) (`STH_mirrorMirror_event.15`)
- depth 3: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.16.md) (`STH_mirrorMirror_event.16`)
- depth 3: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.17.md) (`STH_mirrorMirror_event.17`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
