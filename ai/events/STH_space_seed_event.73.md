# Space Seed

- **Type:** Event
- **ID:** `STH_space_seed_event.73`
- **Listed in:** [Events > STH_space_seed_event](https://www.stnewhorizons.org/ai/events/groups/sth-space-seed-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.73](https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.73)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_space_seed_event` (faction: generic, category: anomaly, 39 events)
- **Title:** Space Seed (text key `STH_space_seed_event.73.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_space_seed_3` ([image](https://www.stnewhorizons.org/pictures/spaceSeed3.webp))
- **Source file:** `STH_anomaly_spaceSeed.txt`

## Description

Khan is enraged by his confinement, and quickly begins to plot a plan to gain control of the \[Root.GetFleetName\]. Requesting the presence of Lieutenant McGivers, he appears to have seduced her, and with her help he is soon able to escape confinement and take control of the Engineering deck, after having awakened a number of the Botany Bay's sleepers.

There he cuts power to the life support systems and locks down the turbolifts and bulkheads throughout the ship.

Khan contacts the bridge and demands the Captain surrenders \[leader.GetHerHis\] ship to Khan.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"shipCaptain"*

## Options (2)

1. Surrender the bridge.
2. Negative.

## Option 1 of 2: Surrender the bridge.

Button text key: `STH_space_seed_event.73.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_space_seed_event.9](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.9.md) after 2 days

### Triggers events

- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.9.md) (`STH_space_seed_event.9`)

## Option 2 of 2: Negative.

Button text key: `STH_space_seed_event.73.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_space_seed_event.10](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.10.md) after 2 days

### Triggers events

- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.10.md) (`STH_space_seed_event.10`)

## Triggered By (1)

Events that fire this event:

- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.72.md) (`STH_space_seed_event.72`) - via option 1 "I surrender the bridge."

## Triggers (2)

Events this event fires:

- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.9.md) (`STH_space_seed_event.9`) - from option 1
- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.10.md) (`STH_space_seed_event.10`) - from option 2

## Event Chain

Part of a chain of 32 events linked by triggering. Chain start: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`)
- depth 1: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.3.md) (`STH_space_seed_event.3`)
- depth 2: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.5.md) (`STH_space_seed_event.5`)
- depth 3: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.7.md) (`STH_space_seed_event.7`)
- depth 4: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.71.md) (`STH_space_seed_event.71`)
- depth 5: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.72.md) (`STH_space_seed_event.72`)
- depth 6: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.73.md) (`STH_space_seed_event.73`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
