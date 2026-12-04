# Klingon-Cardassian Alliance

- **Type:** Event
- **ID:** `STH_tng_mu.21`
- **Listed in:** [Events > STH_tng_mu](https://www.stnewhorizons.org/ai/events/groups/sth-tng-mu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tng_mu&selectedEvent=STH_tng_mu.21](https://www.stnewhorizons.org/events.html?namespace=STH_tng_mu&selectedEvent=STH_tng_mu.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tng_mu` (faction: generic, category: misc, 12 events)
- **Title:** Klingon-Cardassian Alliance (text key `STH_tng_mu.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_tng_mu_scenario_mechanics.txt`

## Description

Having fought for their freedom the Cardassians and Klingons banded together to form a powerful new force in the Quadrant, one capable of taking on the Terrans and that is what happened. The Alliance purged the remains of the Terran Empire pushing them back to Sol.

Distractions from races that were keen to take advantage of the fall of the Terran Empire meant that the Alliance lost control of Sol, but confidence remains high that the threat from Earth has been crushed.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is the ruler
  - Remember this as target *"kca_ruler"*

## Options (1)

1. For the Regent!

## Option 1 of 1: For the Regent!

Button text key: `STH_tng_mu.21.a`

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
- depth 4: [Klingon-Cardassian Alliance](https://www.stnewhorizons.org/ai/events/STH_tng_mu.21.md) (`STH_tng_mu.21`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
