# Space Seed

- **Type:** Event
- **ID:** `STH_space_seed_event.11`
- **Listed in:** [Events > STH_space_seed_event](https://www.stnewhorizons.org/ai/events/groups/sth-space-seed-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.11](https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.11)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_space_seed_event` (faction: generic, category: anomaly, 39 events)
- **Title:** Space Seed (text key `STH_space_seed_event.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_space_seed_4` ([image](https://www.stnewhorizons.org/pictures/spaceSeed4.webp))
- **Source file:** `STH_anomaly_spaceSeed.txt`

## Description

Captain's log, supplemental. Khan has accepted my offer to join the \[Root.Owner.GetName\]. He now has an opportunity to help build a brighter future, for all Humans.

Khan's experience and talent is vast, and the \[Root.Owner.GetName\] will find it difficult to choose where to apply it...'

## Options (4)

1. Use Khan's administrative skills.
2. Use Khan's superior intellect.
3. Use Khan's superior space tactics.
4. Use Khan's superior ground tactics.

## Option 1 of 4: Use Khan's administrative skills.

Button text key: `STH_space_seed_event.11.a`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [STH_space_seed_event.14](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.14.md)

### Triggers events

- [`STH_space_seed_event.14`](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.14.md)

## Option 2 of 4: Use Khan's superior intellect.

Button text key: `STH_space_seed_event.11.b`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [STH_space_seed_event.15](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.15.md)

### Triggers events

- [`STH_space_seed_event.15`](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.15.md)

## Option 3 of 4: Use Khan's superior space tactics.

Button text key: `STH_space_seed_event.11.c`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [STH_space_seed_event.16](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.16.md)

### Triggers events

- [`STH_space_seed_event.16`](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.16.md)

## Option 4 of 4: Use Khan's superior ground tactics.

Button text key: `STH_space_seed_event.11.d`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [STH_space_seed_event.17](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.17.md)

### Triggers events

- [`STH_space_seed_event.17`](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.17.md)

## After Effects

Executed after the player has picked an option (whichever it is):

- **The leader:**
  - +1000 Add Experience
- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 24`
    - `min = 500`
    - `max = 1000000`

## Triggered By (1)

Events that fire this event:

- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.101.md) (`STH_space_seed_event.101`) - via option 1 "Attempt to recruit Khan."

## Triggers (4)

Events this event fires:

- [`STH_space_seed_event.14`](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.14.md) - from option 1
- [`STH_space_seed_event.15`](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.15.md) - from option 2
- [`STH_space_seed_event.16`](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.16.md) - from option 3
- [`STH_space_seed_event.17`](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.17.md) - from option 4

## Event Chain

Part of a chain of 32 events linked by triggering. Chain start: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`)
- depth 1: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.3.md) (`STH_space_seed_event.3`)
- depth 2: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.5.md) (`STH_space_seed_event.5`)
- depth 3: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.7.md) (`STH_space_seed_event.7`)
- depth 4: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.71.md) (`STH_space_seed_event.71`)
- depth 5: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.72.md) (`STH_space_seed_event.72`)
- depth 6: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.73.md) (`STH_space_seed_event.73`)
- depth 7: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.10.md) (`STH_space_seed_event.10`)
- depth 8: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.101.md) (`STH_space_seed_event.101`)
- depth 9: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.11.md) (`STH_space_seed_event.11`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
