# Well Qapla' to you!

- **Type:** Event
- **ID:** `sth_q_events.30`
- **Listed in:** [Events > sth_q_events](https://www.stnewhorizons.org/ai/events/groups/sth-q-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_q_events&selectedEvent=sth_q_events.30](https://www.stnewhorizons.org/events.html?namespace=sth_q_events&selectedEvent=sth_q_events.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_q_events` (faction: q, category: misc, 42 events)
- **Title:** Well Qapla' to you! (text key `sth_q_events.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_q.txt`

## Description

Allow me to introduce myself. I am Q. Just Q. From the Q Continuum.

You Klingons have quite a reputation for violence, don't you? Of course you're not mindless killers like some I could mention... but your primitive code of honour can still lead to some hilariously vicious misunderstandings.

The challenges ahead for you are such that you'd be a fool to turn down the offer of assistance I now make to you.

As a token of my generosity, I'd like to offer you an... uh, hmm. Ah! Have a nice shiny mineral.

Now go ahead, ask me anything!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"q_tips"*

## Options (4)

1. We will take your mineral, Q.
2. Great Houses?
3. The High Council?
4. Go away, Q!

## Option 1 of 4: We will take your mineral, Q.

Button text key: `sth_q_events.30.a`

### Effects

- Gain Minerals +1

## Option 2 of 4: Great Houses?

Button text key: `sth_q_events.30.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_q_events.31](https://www.stnewhorizons.org/ai/events/sth_q_events.31.md)

### Triggers events

- [Great Houses](https://www.stnewhorizons.org/ai/events/sth_q_events.31.md) (`sth_q_events.31`)

## Option 3 of 4: The High Council?

Button text key: `sth_q_events.30.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_q_events.32](https://www.stnewhorizons.org/ai/events/sth_q_events.32.md)

### Triggers events

- [The High Council](https://www.stnewhorizons.org/ai/events/sth_q_events.32.md) (`sth_q_events.32`)

## Option 4 of 4: Go away, Q!

Button text key: `sth_go_away_q`

**Tooltip:** *Q disappears. Forever!* (key `no_q_tutorial`)

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_q_events.11](https://www.stnewhorizons.org/ai/events/sth_q_events.11.md)

### Triggers events

- [Oh, come now...](https://www.stnewhorizons.org/ai/events/sth_q_events.11.md) (`sth_q_events.11`)

## Triggers (3)

Events this event fires:

- [Oh, come now...](https://www.stnewhorizons.org/ai/events/sth_q_events.11.md) (`sth_q_events.11`) - from option 4
- [Great Houses](https://www.stnewhorizons.org/ai/events/sth_q_events.31.md) (`sth_q_events.31`) - from option 2
- [The High Council](https://www.stnewhorizons.org/ai/events/sth_q_events.32.md) (`sth_q_events.32`) - from option 3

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
- depth 21: [Well Qapla' to you!](https://www.stnewhorizons.org/ai/events/sth_q_events.30.md) (`sth_q_events.30`) <- **this event**

## Flags set by this event

`q_tips`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
