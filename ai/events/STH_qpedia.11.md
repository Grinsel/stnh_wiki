# Starbase One

- **Type:** Event
- **ID:** `STH_qpedia.11`
- **Listed in:** [Events > STH_qpedia](https://www.stnewhorizons.org/ai/events/groups/sth-qpedia.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_qpedia&selectedEvent=STH_qpedia.11](https://www.stnewhorizons.org/events.html?namespace=STH_qpedia&selectedEvent=STH_qpedia.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_qpedia` (faction: q, category: misc, 15 events)
- **Title:** Starbase One (text key `STH_qpedia.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_hello_q` ([image](https://www.stnewhorizons.org/pictures/hello_q.webp))
- **Source file:** `STH_q_guide.txt`

## Description

As of our 3.6 update, you can summon the UFP council to Starbase one for a meeting to discuss key events and help manage the Federation and its member worlds. Some worlds will appreciate the support, while others might become frustrated with the micro-management. To open this mechanic simply click on the UFP emblem next to Starbase one or contact them via the contacts tab.

## Options (4)

1. What or Where is Starbase One?
2. What can I do with the Council?
3. Back.
4. Close

## Option 1 of 4: What or Where is Starbase One?

Button text key: `STH_qpedia.11.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_qpedia.12](https://www.stnewhorizons.org/ai/events/STH_qpedia.12.md)

### Triggers events

- [Starbase One](https://www.stnewhorizons.org/ai/events/STH_qpedia.12.md) (`STH_qpedia.12`)

## Option 2 of 4: What can I do with the Council?

Button text key: `STH_qpedia.11.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_qpedia.13](https://www.stnewhorizons.org/ai/events/STH_qpedia.13.md)

### Triggers events

- [The Federation Council](https://www.stnewhorizons.org/ai/events/STH_qpedia.13.md) (`STH_qpedia.13`)

## Option 3 of 4: Back.

Button text key: `STH_qpedia.1.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_qpedia.10](https://www.stnewhorizons.org/ai/events/STH_qpedia.10.md)

### Triggers events

- [The Humans](https://www.stnewhorizons.org/ai/events/STH_qpedia.10.md) (`STH_qpedia.10`)

## Option 4 of 4: Close

Button text key: `CLOSE`

## Triggered By (1)

Events that fire this event:

- [The Humans](https://www.stnewhorizons.org/ai/events/STH_qpedia.10.md) (`STH_qpedia.10`) - via option 3 "Can I talk to the council at any time?"

## Triggers (3)

Events this event fires:

- [The Humans](https://www.stnewhorizons.org/ai/events/STH_qpedia.10.md) (`STH_qpedia.10`) - from option 3
- [Starbase One](https://www.stnewhorizons.org/ai/events/STH_qpedia.12.md) (`STH_qpedia.12`) - from option 1
- [The Federation Council](https://www.stnewhorizons.org/ai/events/STH_qpedia.13.md) (`STH_qpedia.13`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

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
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/STH_qpedia.1.md) (`STH_qpedia.1`)
- depth 10: [The Humans](https://www.stnewhorizons.org/ai/events/STH_qpedia.10.md) (`STH_qpedia.10`)
- depth 11: [Starbase One](https://www.stnewhorizons.org/ai/events/STH_qpedia.11.md) (`STH_qpedia.11`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
