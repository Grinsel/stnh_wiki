# Ship defence complete

- **Type:** Event
- **ID:** `STH_gamma.233`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.233](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.233)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** Ship defence complete (text key `STH_gamma.233.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_shipInvaded` ([image](https://www.stnewhorizons.org/pictures/shipInvaded.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

Following a fierce firefight down the corridors of \[gamma_ship_name.GetName\] led by \[gamma_leader_name.GetName\] the \[Root.GetName\] forces were able to defend the ship and push the invaders back and force them into a full retreat just in time for the engineering teams to restore power to the engines to allow the fleet to make an escape to warp.

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - **The owner:**
    - Country flag *"gamma_missions_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"gamma_ship_name"*
- **The leader:**
  - Remember this as target *"gamma_leader_name"*
- **The fleet:**
  - Remember this as target *"gamma_fleet_name"*

## Options (1)

1. Well done.

## Option 1 of 1: Well done.

Button text key: `STH_gamma.233.a`

### Effects

- **The leader:**
  - +500 Add Experience
- Trigger event [STH_gamma.235](https://www.stnewhorizons.org/ai/events/STH_gamma.235.md) after 7 days

### Triggers events

- [Freedom for the Tosk](https://www.stnewhorizons.org/ai/events/STH_gamma.235.md) (`STH_gamma.235`)

## Triggered By (1)

Events that fire this event:

- [Fleet under Attack](https://www.stnewhorizons.org/ai/events/STH_gamma.232.md) (`STH_gamma.232`) - via option 1 "Attempt to defend the ship."

## Triggers (1)

Events this event fires:

- [Freedom for the Tosk](https://www.stnewhorizons.org/ai/events/STH_gamma.235.md) (`STH_gamma.235`) - from option 1

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`)
- depth 3: [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)
- depth 4: [Freedom for the Tosk](https://www.stnewhorizons.org/ai/events/STH_gamma.235.md) (`STH_gamma.235`)
- depth 5: [Ship defence complete](https://www.stnewhorizons.org/ai/events/STH_gamma.233.md) (`STH_gamma.233`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
