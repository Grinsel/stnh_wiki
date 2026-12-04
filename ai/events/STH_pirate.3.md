# Transport under attack

- **Type:** Event
- **ID:** `STH_pirate.3`
- **Listed in:** [Events > STH_pirate](https://www.stnewhorizons.org/ai/events/groups/sth-pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.3](https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.3)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_pirate` (faction: generic, category: misc, 17 events)
- **Title:** Transport under attack (text key `STH_pirate.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_derelict_ship` ([image](https://www.stnewhorizons.org/pictures/derelict_ship.webp))
- **Source file:** `STH_pirate_events.txt`

## Description

\[gorn_pirate_rescue_leader.GetName\] in command of \[gorn_pirate_rescue_ship.GetName\] have arrived on the scene. The transport ship is adrift with its power levels failing fast, sensors are picking up faint life signs. The attackers are not currently in the vicinity, but all the signs point towards a trap, in order to rescue the survivors we must lower our shields, but this will almost certainly provoke a large attack against the \[gorn_pirate_rescue_ship.GetName\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"gorn_pirate_rescue_ship"*
- **The leader:**
  - Remember this as target *"gorn_pirate_rescue_leader"*
  - **Set Timed Leader Flag:**
    - Flag: Gorn Pirate Rescue Ship
    - `days = 900`
- **The owner:**
  - **Pick a random owned fleet:**
    - **Where:**
      - Fleet flag *"gorn_target_ship"* is set
    - Trigger event [STH_pirate.7](https://www.stnewhorizons.org/ai/events/STH_pirate.7.md) after 15 days

## Options (2)

1. It is our duty to rescue those in trouble.
2. Raise shields we must defend the ship.

## Option 1 of 2: It is our duty to rescue those in trouble.

Button text key: `STH_pirate.3.a`

### Effects

- **The owner:**
  - Set country flag *"attempt_rescue"*
  - Trigger event [STH_pirate.4](https://www.stnewhorizons.org/ai/events/STH_pirate.4.md) after 1 days

### Triggers events

- [Pirates Attack!](https://www.stnewhorizons.org/ai/events/STH_pirate.4.md) (`STH_pirate.4`)

### Flags set

`attempt_rescue`

## Option 2 of 2: Raise shields we must defend the ship.

Button text key: `STH_pirate.3.b`

### Effects

- **The owner:**
  - Set country flag *"no_attempt_rescue"*
  - Trigger event [STH_pirate.4](https://www.stnewhorizons.org/ai/events/STH_pirate.4.md) after 1 days

### Triggers events

- [Pirates Attack!](https://www.stnewhorizons.org/ai/events/STH_pirate.4.md) (`STH_pirate.4`)

### Flags set

`no_attempt_rescue`

## Triggers (2)

Events this event fires:

- [Pirates Attack!](https://www.stnewhorizons.org/ai/events/STH_pirate.4.md) (`STH_pirate.4`) - from option 1, option 2
- [`STH_pirate.7`](https://www.stnewhorizons.org/ai/events/STH_pirate.7.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Transport under attack](https://www.stnewhorizons.org/ai/events/STH_pirate.3.md) (`STH_pirate.3`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Transport under attack](https://www.stnewhorizons.org/ai/events/STH_pirate.3.md) (`STH_pirate.3`) <- **this event**
- depth 1: [Pirates Attack!](https://www.stnewhorizons.org/ai/events/STH_pirate.4.md) (`STH_pirate.4`)
- depth 1: [`STH_pirate.7`](https://www.stnewhorizons.org/ai/events/STH_pirate.7.md)

## Flags set by this event

`attempt_rescue`, `gorn_pirate_rescue_ship`, `no_attempt_rescue`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
