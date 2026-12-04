# Fleet under Attack

- **Type:** Event
- **ID:** `STH_gamma.232`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.232](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.232)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** Fleet under Attack (text key `STH_gamma.232.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_spaceBattle3` ([image](https://www.stnewhorizons.org/pictures/spaceBattle3.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

Rejecting the Oschean Hunters was a risky decision and they have not responded positively, launching a swift attack on the \[gamma_ship_name.GetName\] quickly disabling the warp drive and boarding the ship. \[gamma_leader_name.GetName\] quickly sounds the intruder alert and calls for security teams to repel the boarders.

The Oschean's remind us that they are only after the Tosk and there is still time to hand them over.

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

1. Attempt to defend the ship.

## Option 1 of 1: Attempt to defend the ship.

Button text key: `STH_gamma.232.a`

### Effects

- **The leader:**
  - +50 Add Experience
- **Randomly choose one of:**
  - **70:**
    - **Modifier:**
      - `factor = 2`
      - **The fleet:**
        - Num Ships: at least 4
    - **Modifier:**
      - `factor = 10`
      - **The leader:**
        - Is Hero: **yes**
    - Trigger event [STH_gamma.233](https://www.stnewhorizons.org/ai/events/STH_gamma.233.md) after 3 days
  - **30:**
    - Trigger event [STH_gamma.234](https://www.stnewhorizons.org/ai/events/STH_gamma.234.md) after 3 days

### Triggers events

- [Ship defence complete](https://www.stnewhorizons.org/ai/events/STH_gamma.233.md) (`STH_gamma.233`)
- [Ship's defences breached](https://www.stnewhorizons.org/ai/events/STH_gamma.234.md) (`STH_gamma.234`)

## Triggered By (1)

Events that fire this event:

- [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_gamma.231.md) (`STH_gamma.231`) - via option 4 "You will not take them from us."

## Triggers (2)

Events this event fires:

- [Ship defence complete](https://www.stnewhorizons.org/ai/events/STH_gamma.233.md) (`STH_gamma.233`) - from option 1
- [Ship's defences breached](https://www.stnewhorizons.org/ai/events/STH_gamma.234.md) (`STH_gamma.234`) - from option 1

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`)
- depth 3: [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)
- depth 4: [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_gamma.231.md) (`STH_gamma.231`)
- depth 5: [Fleet under Attack](https://www.stnewhorizons.org/ai/events/STH_gamma.232.md) (`STH_gamma.232`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
