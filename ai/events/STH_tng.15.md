# Romulan Neutral Zone

- **Type:** Event
- **ID:** `STH_tng.15`
- **Listed in:** [Events > STH_tng](https://www.stnewhorizons.org/ai/events/groups/sth-tng.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.15](https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.15)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tng` (faction: generic, category: misc, 23 events)
- **Title:** Romulan Neutral Zone (text key `STH_tng.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanStarfleet` ([image](https://www.stnewhorizons.org/pictures/romulan_starfleet_standoff.webp))
- **Source file:** `STH_tng_scenario_mechanics.txt`

## Description

The Neutral Zone was established by treaty after the end of the Earth-Romulan War and has existed ever since, creating a buffer between the United Federation of Planets and the Romulan Star Empire. Entry into the Neutral Zone is an constitutes act of war and has kept the peace between these two major powers for many years.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Remember this as target *"rom_country"*

## Options (1)

1. Form the Neutral Zone.

## Option 1 of 1: Form the Neutral Zone.

Button text key: `STH_tng.15.a`

### Effects

- ***Behind the scenes:***
  - **Target "rom country":**
    - Trigger event [STH_tng.16](https://www.stnewhorizons.org/ai/events/STH_tng.16.md) after 1 days

### Triggers events

- [Federation Neutral Zone](https://www.stnewhorizons.org/ai/events/STH_tng.16.md) (`STH_tng.16`)

## Triggered By (1)

Events that fire this event:

- [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Federation Neutral Zone](https://www.stnewhorizons.org/ai/events/STH_tng.16.md) (`STH_tng.16`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Romulan Neutral Zone](https://www.stnewhorizons.org/ai/events/STH_tng.15.md) (`STH_tng.15`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
