# Starship Utilities

- **Type:** Event
- **ID:** `sth_q_events.2010`
- **Listed in:** [Events > sth_q_events](groups/sth-q-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_q_events&selectedEvent=sth_q_events.2010](https://www.stnewhorizons.org/events.html?namespace=sth_q_events&selectedEvent=sth_q_events.2010)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_q_events` (faction: q, category: misc, 42 events)
- **Title:** Starship Utilities (text key `sth_q_events.2010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_q.txt`

## Description

A good ship design is like a work of art: subtle, nuanced, and with eyes that follow you across the room. It's important to know what you are doing, and that's why I'm here.

One of the most important things to consider is how you assign utilities. There are three types: Tactical, in red, Engineering, in gold and Support in blue. Each utility offers different benefits and optimisations for you to exploit.

Tactical slots typically grant a variety of bonuses to weapons damage, range and performance. Engineering utilities offer additional defensive capabilities. Support slots generally afford bonuses to speed, evasion or accuracy.

You can place additional backup reactors in all three utility slots for additional power.

Beyond these are the auxiliary slots which provide a variety of out-of-combat bonuses.

## Trigger Conditions

The event can only fire if:

- Show Qtips: **yes**
- **None of these:**
  - Country flag *"QTipShipUtilities"* is set

## Options (4)

1. Starship designs?
2. Starship sections?
3. Understood.
4. Go away, Q!

## Option 1 of 4: Starship designs?

Button text key: `sth_q_events.2010.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_q_events.2000](sth_q_events.2000.md)

### Triggers events

- [Ship Designer](sth_q_events.2000.md) (`sth_q_events.2000`)

## Option 2 of 4: Starship sections?

Button text key: `sth_q_events.2010.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_q_events.2020](sth_q_events.2020.md)

### Triggers events

- [Starship Sections](sth_q_events.2020.md) (`sth_q_events.2020`)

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
  - Trigger event [sth_q_events.11](sth_q_events.11.md)

### Triggers events

- [Oh, come now...](sth_q_events.11.md) (`sth_q_events.11`)

## Triggered By (2)

Events that fire this event:

- [Ship Designer](sth_q_events.2000.md) (`sth_q_events.2000`) - via option 1 "Starship utilities?"
- [Starship Sections](sth_q_events.2020.md) (`sth_q_events.2020`) - via option 2 "Starship utilities?"

## Triggers (3)

Events this event fires:

- [Oh, come now...](sth_q_events.11.md) (`sth_q_events.11`) - from option 4
- [Ship Designer](sth_q_events.2000.md) (`sth_q_events.2000`) - from option 1
- [Starship Sections](sth_q_events.2020.md) (`sth_q_events.2020`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](STH_tng.6.md); this event is at depth 21.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](STH_tng.6.md)
- depth 1: [`STH_tng.1`](STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](STH_policy.999.md) (`STH_policy.999`)
- depth 9: [The Q Continuum](sth_start.1001.md) (`sth_start.1001`)
- depth 10: [An invitation to join the peace summit at Babel One](STH_babel.11.md) (`STH_babel.11`)
- depth 11: [`STH_babel.30`](STH_babel.30.md)
- depth 12: [`STH_babel.31`](STH_babel.31.md)
- depth 13: [`STH_babel.32`](STH_babel.32.md)
- depth 14: [The Coalition of Planets Formed](STH_babel.13.md) (`STH_babel.13`)
- depth 15: [The United Federation of Planets](theFederation.1.md) (`theFederation.1`)
- depth 16: [`theFederation.1004`](theFederation.1004.md)
- depth 17: [The United Federation of Planets](theFederation.10.md) (`theFederation.10`)
- depth 18: [The United Federation of Planets](theFederation.6.md) (`theFederation.6`)
- depth 19: [Federation? Whoop-ti-doo!](sth_q_events.6000.md) (`sth_q_events.6000`)
- depth 20: [Oh, come now...](sth_q_events.11.md) (`sth_q_events.11`)
- depth 21: [Starship Utilities](sth_q_events.2010.md) (`sth_q_events.2010`) <- **this event**

## Flags set by this event

`QTipShipUtilities`

---

[Events index](index.md) | [All areas](../index.md)
