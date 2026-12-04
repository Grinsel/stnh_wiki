# Republic of Hope

- **Type:** Event
- **ID:** `STH_tng_mu.22`
- **Listed in:** [Events > STH_tng_mu](https://www.stnewhorizons.org/ai/events/groups/sth-tng-mu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tng_mu&selectedEvent=STH_tng_mu.22](https://www.stnewhorizons.org/events.html?namespace=STH_tng_mu&selectedEvent=STH_tng_mu.22)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tng_mu` (faction: generic, category: misc, 12 events)
- **Title:** Republic of Hope (text key `STH_tng_mu.22.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_tng_mu_scenario_mechanics.txt`

## Description

As the Terran Empire fell, many of the races long-held as subjects by the Terrans took their chance to break free and reclaim their worlds from the iron grip of the Terran Emperor and formed a new republic, one built on peace, hope, and freedom.

Many within this Republic are aware of the looming threat of the Alliance and others cannot forget the risk that even a defeated Terran Empire could pose.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is not the ruler
    - Leader flag *"sarek"* is set
  - Remember this as target *"sarekLeader"*
- Assign leader: Target "sarekLeader"
- **Pick a random owned leader:**
  - **Where:**
    - Is the ruler
  - Remember this as target *"coh_ruler"*

## Options (1)

1. Live Long and Prosper.

## Option 1 of 1: Live Long and Prosper.

Button text key: `STH_tng_mu.22.a`

## Triggered By (1)

Events that fire this event:

- [`STH_tng_mu.11`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.11.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng_mu.11`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.11.md)
- depth 4: [Republic of Hope](https://www.stnewhorizons.org/ai/events/STH_tng_mu.22.md) (`STH_tng_mu.22`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
