# You can't control everything...

- **Type:** Event
- **ID:** `sth_q_events.6001`
- **Listed in:** [Events > sth_q_events](https://www.stnewhorizons.org/ai/events/groups/sth-q-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_q_events&selectedEvent=sth_q_events.6001](https://www.stnewhorizons.org/events.html?namespace=sth_q_events&selectedEvent=sth_q_events.6001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_q_events` (faction: q, category: misc, 42 events)
- **Title:** You can't control everything... (text key `sth_q_events.6001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_q.txt`

## Description

Your Federation may be a state in its own right, but the homeworlds of your members are governed by their own politicians.

Member Worlds will organise their own local defence forces, and contribute to the Federation budget. They may even be able to contribute unique technologies through the Federation Council.

Just don't expect to be deciding what \[member_world_1.GetSpeciesName\] school children eat for lunch.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country type is **Ufp Member World**
  - Remember this as target *"member_world_1"*

## Options (4)

1. Understood.
2. Council?
3. Member Worlds?
4. Go away, Q!

## Option 1 of 4: Understood.

Button text key: `sth_understood`

## Option 2 of 4: Council?

Button text key: `sth_q_events.6001.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_q_events.6002](https://www.stnewhorizons.org/ai/events/sth_q_events.6002.md)

### Triggers events

- [Who doesn't like a good Council?](https://www.stnewhorizons.org/ai/events/sth_q_events.6002.md) (`sth_q_events.6002`)

## Option 3 of 4: Member Worlds?

Button text key: `sth_q_events.6001.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_q_events.6003](https://www.stnewhorizons.org/ai/events/sth_q_events.6003.md)

### Triggers events

- [Grow, grow, grow.](https://www.stnewhorizons.org/ai/events/sth_q_events.6003.md) (`sth_q_events.6003`)

## Option 4 of 4: Go away, Q!

Button text key: `sth_go_away_q`

**Tooltip:** *Q disappears. Forever!* (key `no_q_tutorial`)

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_q_events.11](https://www.stnewhorizons.org/ai/events/sth_q_events.11.md)

### Triggers events

- [Oh, come now...](https://www.stnewhorizons.org/ai/events/sth_q_events.11.md) (`sth_q_events.11`)

## Triggered By (3)

Events that fire this event:

- [Federation? Whoop-ti-doo!](https://www.stnewhorizons.org/ai/events/sth_q_events.6000.md) (`sth_q_events.6000`) - via option 2 "Member Worlds?"
- [Who doesn't like a good Council?](https://www.stnewhorizons.org/ai/events/sth_q_events.6002.md) (`sth_q_events.6002`) - via option 2 "Homeworlds?"
- [Grow, grow, grow.](https://www.stnewhorizons.org/ai/events/sth_q_events.6003.md) (`sth_q_events.6003`) - via option 2 "Homeworlds?"

## Triggers (3)

Events this event fires:

- [Oh, come now...](https://www.stnewhorizons.org/ai/events/sth_q_events.11.md) (`sth_q_events.11`) - from option 4
- [Who doesn't like a good Council?](https://www.stnewhorizons.org/ai/events/sth_q_events.6002.md) (`sth_q_events.6002`) - from option 2
- [Grow, grow, grow.](https://www.stnewhorizons.org/ai/events/sth_q_events.6003.md) (`sth_q_events.6003`) - from option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 20.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)
- depth 10: [An invitation to join the peace summit at Babel One](https://www.stnewhorizons.org/ai/events/STH_babel.11.md) (`STH_babel.11`)
- depth 11: [`STH_babel.30`](https://www.stnewhorizons.org/ai/events/STH_babel.30.md)
- depth 12: [`STH_babel.31`](https://www.stnewhorizons.org/ai/events/STH_babel.31.md)
- depth 13: [`STH_babel.32`](https://www.stnewhorizons.org/ai/events/STH_babel.32.md)
- depth 14: [The Coalition of Planets Formed](https://www.stnewhorizons.org/ai/events/STH_babel.13.md) (`STH_babel.13`)
- depth 15: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1.md) (`theFederation.1`)
- depth 16: [`theFederation.1004`](https://www.stnewhorizons.org/ai/events/theFederation.1004.md)
- depth 17: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.10.md) (`theFederation.10`)
- depth 18: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.6.md) (`theFederation.6`)
- depth 19: [Federation? Whoop-ti-doo!](https://www.stnewhorizons.org/ai/events/sth_q_events.6000.md) (`sth_q_events.6000`)
- depth 20: [You can't control everything...](https://www.stnewhorizons.org/ai/events/sth_q_events.6001.md) (`sth_q_events.6001`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
