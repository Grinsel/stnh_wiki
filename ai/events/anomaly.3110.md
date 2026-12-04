# Of Transmissions Past

- **Type:** Event
- **ID:** `anomaly.3110`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3110](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3110)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Of Transmissions Past (text key `anomaly.3110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_alien_ruins` ([image](https://www.stnewhorizons.org/pictures/alien_ruins.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

As expected, the \[Root.GetName\] has located the source of the transmission emanating from \[From.GetName\].

While the planet is otherwise seemingly untouched by alien hands, a lone monolith of some sleek off-white mineral stands atop a hill in the southern hemisphere. It is from within this monument that the signal emerges, the enclosure clearly built for longevity rather than resonance.

Science Officer \[Root.GetLeaderName\] has gone out of their way to establish the parameters for a Special Project that would decode the information the signal carries.

## Options (3)

1. An appropriate initiative.
2. We have little to gain by listening to the dead.
3. Raze the monument, find the transmitter.

## Option 1 of 3: An appropriate initiative.

Button text key: `anomaly.3110.a`

### Effects

- **The source:**
  - **Enable special project:**
    - Name: Monumental Transmission
    - Location: This
    - Owner: Root.Owner

## Option 2 of 3: We have little to gain by listening to the dead.

Button text key: `anomaly.3110.b`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 6`
    - `min = 40`
    - `max = 100`

## Option 3 of 3: Raze the monument, find the transmitter.

Button text key: `anomaly.3110.c`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [anomaly.3111](https://www.stnewhorizons.org/ai/events/anomaly.3111.md)
    - **50:**
      - Trigger event [anomaly.3112](https://www.stnewhorizons.org/ai/events/anomaly.3112.md)

### Triggers events

- [Of Transmissions Crushed](https://www.stnewhorizons.org/ai/events/anomaly.3111.md) (`anomaly.3111`)
- [Of Transmissions Crushed](https://www.stnewhorizons.org/ai/events/anomaly.3112.md) (`anomaly.3112`)

## Triggers (2)

Events this event fires:

- [Of Transmissions Crushed](https://www.stnewhorizons.org/ai/events/anomaly.3111.md) (`anomaly.3111`) - from option 3
- [Of Transmissions Crushed](https://www.stnewhorizons.org/ai/events/anomaly.3112.md) (`anomaly.3112`) - from option 3

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Of Transmissions Past](https://www.stnewhorizons.org/ai/events/anomaly.3110.md) (`anomaly.3110`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Of Transmissions Past](https://www.stnewhorizons.org/ai/events/anomaly.3110.md) (`anomaly.3110`) <- **this event**
- depth 1: [Of Transmissions Crushed](https://www.stnewhorizons.org/ai/events/anomaly.3111.md) (`anomaly.3111`)
- depth 1: [Of Transmissions Crushed](https://www.stnewhorizons.org/ai/events/anomaly.3112.md) (`anomaly.3112`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
