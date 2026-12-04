# Three Year Mission 1: A Mission from Home

- **Type:** Event
- **ID:** `STH_expedition_1.24`
- **Listed in:** [Events > STH_expedition_1](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.24](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.24)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_1` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 1: A Mission from Home (text key `STH_expedition.24.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_alienProbe` ([image](https://www.stnewhorizons.org/pictures/alienProbe.webp))
- **Source file:** `STH_expedition_events_1.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

We have picked up the signal of one of our early space exploration probes, which left \[Root.Owner.Capital.GetName\] hundreds of years ago seeking out signs of alien life.

Our scientists believe it should be now be in the vicinity of our expedition and would like it to be investigated.

## Description variant 2 of 2

\[sth_expedition_leader_1.GetName\] we have a new mission from \[Root.Owner.Capital.GetName\]. Our astrometrics team would like you to perform a number of scans on a proto-star cluster not far from your location.

It would prove a unique opportunity to scan this phenomena and delight our scientists back home.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_leader_1"* is set
  - Remember this as target *"sth_expedition_leader_1"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_ship_1"* is set
  - Remember this as target *"sth_expedition_ship_1"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"sth_expedition_fleet_1"* is set
  - Remember this as target *"sth_expedition_fleet_1"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_expedition.24.a`

### Effects

- **Target "sth expedition leader 1":**
  - **Randomly choose one of:**
    - **33:**
      - +500 Add Experience
    - **33:**
      - +700 Add Experience
    - **33:**
      - +1000 Add Experience

## Triggered By (2)

Events that fire this event:

- [`STH_expedition_1.6`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.6.md) - via its own effects (not a specific option)
- [`STH_expedition_1.7`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.7.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [`STH_expedition_1.6`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.6.md)
- depth 3: [Three Year Mission 1: A Mission from Home](https://www.stnewhorizons.org/ai/events/STH_expedition_1.24.md) (`STH_expedition_1.24`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
