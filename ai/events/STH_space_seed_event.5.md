# Space Seed

- **Type:** Event
- **ID:** `STH_space_seed_event.5`
- **Listed in:** [Events > STH_space_seed_event](https://www.stnewhorizons.org/ai/events/groups/sth-space-seed-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.5](https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.5)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_space_seed_event` (faction: generic, category: anomaly, 39 events)
- **Title:** Space Seed (text key `STH_space_seed_event.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_space_seed_2` ([image](https://www.stnewhorizons.org/pictures/spaceSeed2.webp))
- **Source file:** `STH_anomaly_spaceSeed.txt`

## Description

As the away team rematerialises they discover that they are amongst numerous stasis chambers with humans from the 20th century asleep in them. Lieutenant McGivers is in awe that this is a sleeper ship.

'Captain, it's a sleeper ship.'

'Suspended animation?'

The Medical Officer begins to examine the bodies inside the compartments and determines that they are in decent shape for being in suspended animation for over two centuries. The Medical Officers tricorder alerts him to a compartment beginning to awaken the occupant.

'We've triggered something, all right. His heart beat is increasing. Now passing eight beats per minute. There are some signs of respiration beginning.'

## Options (2)

1. We must save him.
2. Let him die, the risk is too great.

## Option 1 of 2: We must save him.

Button text key: `STH_space_seed_event.5.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_space_seed_event.7](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.7.md) after 2 days

### Triggers events

- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.7.md) (`STH_space_seed_event.7`)

## Option 2 of 2: Let him die, the risk is too great.

Button text key: `STH_space_seed_event.5.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_space_seed_event.8](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.8.md) after 2 days

### Triggers events

- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.8.md) (`STH_space_seed_event.8`)

## Triggered By (1)

Events that fire this event:

- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.3.md) (`STH_space_seed_event.3`) - via option 1 "The bridge is yours, Number One."

## Triggers (2)

Events this event fires:

- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.7.md) (`STH_space_seed_event.7`) - from option 1
- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.8.md) (`STH_space_seed_event.8`) - from option 2

## Event Chain

Part of a chain of 32 events linked by triggering. Chain start: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`)
- depth 1: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.3.md) (`STH_space_seed_event.3`)
- depth 2: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.5.md) (`STH_space_seed_event.5`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
