# Ship Designer

- **Type:** Event
- **ID:** `sth_q_events.2000`
- **Listed in:** [Events > sth_q_events](https://www.stnewhorizons.org/ai/events/groups/sth-q-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_q_events&selectedEvent=sth_q_events.2000](https://www.stnewhorizons.org/events.html?namespace=sth_q_events&selectedEvent=sth_q_events.2000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_q_events` (faction: q, category: misc, 42 events)
- **Title:** Ship Designer (text key `sth_q_events.2000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_q.txt`

## Description

So you've discovered a new ship class and now you want ME to tell you how to build them?

No?

Well tough, listen up.

Head into the ship designer, the F9 key should work. There you'll find the new ship class design has been provided for you.

If not, just use the 'New Design' option in the top left of the window, and select the new ship class ship size.

I assume you know the difference between the sections that make up a starship and the utilities equipped?

## Trigger Conditions

The event can only fire if:

- Show Qtips: **yes**
- **None of these:**
  - Country flag *"QTipShipUtilities"* is set

## Options (4)

1. Starship utilities?
2. Starship sections?
3. Understood.
4. Go away, Q!

## Option 1 of 4: Starship utilities?

Button text key: `sth_q_events.2000.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_q_events.2010](https://www.stnewhorizons.org/ai/events/sth_q_events.2010.md)

### Triggers events

- [Starship Utilities](https://www.stnewhorizons.org/ai/events/sth_q_events.2010.md) (`sth_q_events.2010`)

## Option 2 of 4: Starship sections?

Button text key: `sth_q_events.2000.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_q_events.2020](https://www.stnewhorizons.org/ai/events/sth_q_events.2020.md)

### Triggers events

- [Starship Sections](https://www.stnewhorizons.org/ai/events/sth_q_events.2020.md) (`sth_q_events.2020`)

## Option 3 of 4: Understood.

Button text key: `sth_understood`

### Effects

- ***Behind the scenes:***
  - Set country flag *"QTipShipUtilities"*

### Flags set

`QTipShipUtilities`

## Option 4 of 4: Go away, Q!

Button text key: `sth_go_away_q`

**Tooltip:** *Q disappears. Forever!* (key `no_q_tutorial`)

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_q_events.11](https://www.stnewhorizons.org/ai/events/sth_q_events.11.md)

### Triggers events

- [Oh, come now...](https://www.stnewhorizons.org/ai/events/sth_q_events.11.md) (`sth_q_events.11`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_designed`

## Triggered By (2)

Events that fire this event:

- [Starship Utilities](https://www.stnewhorizons.org/ai/events/sth_q_events.2010.md) (`sth_q_events.2010`) - via option 1 "Starship designs?"
- [Starship Sections](https://www.stnewhorizons.org/ai/events/sth_q_events.2020.md) (`sth_q_events.2020`) - via option 1 "Starship designs?"

## Triggers (3)

Events this event fires:

- [Oh, come now...](https://www.stnewhorizons.org/ai/events/sth_q_events.11.md) (`sth_q_events.11`) - from option 4
- [Starship Utilities](https://www.stnewhorizons.org/ai/events/sth_q_events.2010.md) (`sth_q_events.2010`) - from option 1
- [Starship Sections](https://www.stnewhorizons.org/ai/events/sth_q_events.2020.md) (`sth_q_events.2020`) - from option 2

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
- depth 21: [Ship Designer](https://www.stnewhorizons.org/ai/events/sth_q_events.2000.md) (`sth_q_events.2000`) <- **this event**

## Flags set by this event

`QTipShipUtilities`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
