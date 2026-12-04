# Terran Resistance

- **Type:** Event
- **ID:** `STH_tng_mu.20`
- **Listed in:** [Events > STH_tng_mu](https://www.stnewhorizons.org/ai/events/groups/sth-tng-mu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tng_mu&selectedEvent=STH_tng_mu.20](https://www.stnewhorizons.org/events.html?namespace=STH_tng_mu&selectedEvent=STH_tng_mu.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tng_mu` (faction: generic, category: misc, 12 events)
- **Title:** Terran Resistance (text key `STH_tng_mu.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `terran_room` ([image](https://www.stnewhorizons.org/pictures/terran_room.webp))
- **Source file:** `STH_tng_mu_scenario_mechanics.txt`

## Description

Times have been harsh on the Terrans since the glory days, the short-lived Republic became a target for the newly formed Klingon-Cardassian Alliance, who rose to power and swept across former Terran Empire worlds pushing them back to Earth and subjecting its people.

Under a band of war heroes a brave resistance was started and managed to reclaim key Terran strongholds whilst The Alliance's attentions were elsewhere.

The future of the Terrans now sits with a new generation, led by heroes from a past era.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is the ruler
  - Remember this as target *"terran_ruler"*

## Options (1)

1. Long Live the Empire!

## Option 1 of 1: Long Live the Empire!

Button text key: `STH_tng_mu.20.a`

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
- depth 4: [Terran Resistance](https://www.stnewhorizons.org/ai/events/STH_tng_mu.20.md) (`STH_tng_mu.20`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
