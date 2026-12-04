# Great Houses

- **Type:** Event
- **ID:** `sth_q_events.31`
- **Listed in:** [Events > sth_q_events](https://www.stnewhorizons.org/ai/events/groups/sth-q-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_q_events&selectedEvent=sth_q_events.31](https://www.stnewhorizons.org/events.html?namespace=sth_q_events&selectedEvent=sth_q_events.31)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_q_events` (faction: q, category: misc, 42 events)
- **Title:** Great Houses (text key `sth_q_events.31.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_q.txt`

## Description

The Great Houses act as semi-independent subjects. They can be a source of great strength to a savvy ruler who knows how to manage them.

They all want the same thing, honour, favor, and governorship over the empire's worlds. Provide, and their fleets will grow, and your enemies will worry. Withhold, and you may suffer rebellion.

You can interact with them via the contacts window or select their flag from the fleets or planets UI.

New factions represent the Noble Houses of the empire, these Houses are not as powerful as the Great Houses but can be promoted, which can upset the status quo!

## Options (3)

1. Understood.
2. The High Council?
3. Go away, Q!

## Option 1 of 3: Understood.

Button text key: `sth_understood`

## Option 2 of 3: The High Council?

Button text key: `sth_q_events.31.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_q_events.32](https://www.stnewhorizons.org/ai/events/sth_q_events.32.md)

### Triggers events

- [The High Council](https://www.stnewhorizons.org/ai/events/sth_q_events.32.md) (`sth_q_events.32`)

## Option 3 of 3: Go away, Q!

Button text key: `sth_go_away_q`

**Tooltip:** *Q disappears. Forever!* (key `no_q_tutorial`)

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_q_events.11](https://www.stnewhorizons.org/ai/events/sth_q_events.11.md)

### Triggers events

- [Oh, come now...](https://www.stnewhorizons.org/ai/events/sth_q_events.11.md) (`sth_q_events.11`)

## Triggered By (2)

Events that fire this event:

- [Well Qapla' to you!](https://www.stnewhorizons.org/ai/events/sth_q_events.30.md) (`sth_q_events.30`) - via option 2 "Great Houses?"
- [The High Council](https://www.stnewhorizons.org/ai/events/sth_q_events.32.md) (`sth_q_events.32`) - via option 2 "Great Houses?"

## Triggers (2)

Events this event fires:

- [Oh, come now...](https://www.stnewhorizons.org/ai/events/sth_q_events.11.md) (`sth_q_events.11`) - from option 3
- [The High Council](https://www.stnewhorizons.org/ai/events/sth_q_events.32.md) (`sth_q_events.32`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 21.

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
- depth 20: [Oh, come now...](https://www.stnewhorizons.org/ai/events/sth_q_events.11.md) (`sth_q_events.11`)
- depth 21: [Great Houses](https://www.stnewhorizons.org/ai/events/sth_q_events.31.md) (`sth_q_events.31`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
