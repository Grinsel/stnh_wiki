# Good Hunting?

- **Type:** Event
- **ID:** `sth_q_events.1030`
- **Listed in:** [Events > (no namespace)](https://www.stnewhorizons.org/ai/events/groups/no-namespace.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?selectedEvent=sth_q_events.1030](https://www.stnewhorizons.org/events.html?selectedEvent=sth_q_events.1030)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** none
- **Title:** Good Hunting? (text key `sth_q_events.1030.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_q_relic_hunters.txt`

## Description

Let loose the hounds and let's start the hunt! What's that? You only hunt worthy prey? Well then, that's only sporting of you! If you insist on hunting intelligent races, the least you could do is make it a spectator sport! You should be aware that you can only use enslaved races that way if they are set to the Livestock slavery type. Only the most clever and strongest of prey will do, however, as they provide the best sport! Be sure to replenish your preserves once in a while, lest your hunters go hungry!

## Trigger Conditions

The event can only fire if:

- Show Qtips: **yes**
- Last Increased Tech: Sapient Resource Management
- Species class is **Humanoid** OR Uses Farmer Hunter:

## Options (2)

1. Understood.
2. Go away, Q!

## Option 1 of 2: Understood.

Button text key: `sth_understood`

## Option 2 of 2: Go away, Q!

Button text key: `sth_go_away_q`

**Tooltip:** *Q disappears. Forever!* (key `no_q_tutorial`)

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_q_events.11](https://www.stnewhorizons.org/ai/events/sth_q_events.11.md)

### Triggers events

- [Oh, come now...](https://www.stnewhorizons.org/ai/events/sth_q_events.11.md) (`sth_q_events.11`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

## Triggers (1)

Events this event fires:

- [Oh, come now...](https://www.stnewhorizons.org/ai/events/sth_q_events.11.md) (`sth_q_events.11`) - from option 2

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
- depth 21: [Good Hunting?](https://www.stnewhorizons.org/ai/events/sth_q_events.1030.md) (`sth_q_events.1030`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
