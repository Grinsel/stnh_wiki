# Fleet Maneuvers: Ships Lost

- **Type:** Event
- **ID:** `diplomatic.1012`
- **Listed in:** [Events > diplomatic](https://www.stnewhorizons.org/ai/events/groups/diplomatic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.1012](https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.1012)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `diplomatic` (faction: generic, category: diplomacy, 34 events)
- **Title:** Fleet Maneuvers: Ships Lost (text key `diplomatic.1012.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_large_fleet` ([image](https://www.stnewhorizons.org/pictures/large_fleet.webp))
- **Source file:** `diplomatic_events_2.txt`

## Description

The \[destroyed_ship_1.GetName\] and the \[destroyed_ship_2.GetName\] were both tragically lost with all hands when the two starships collided during a high-speed maneuver that was part of the ongoing \[exercise_system.GetName\] naval drills. Next of kin have been notified.

## Trigger Conditions

The event can only fire if:

- Target "exercise fleet" exists
- **Target "exercise fleet":**
  - Num Ships: more than 1

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Repeat while:**
  - `count = 2`
  - **Pick a random owned ship:**
    - **Where:**
      - **The fleet:**
        - Is the same as Target "exercise fleet"
    - Destroy Ship: This

## Options (1)

1. A sad day.

## Option 1 of 1: A sad day.

Button text key: `diplomatic.1012.a`

**Tooltip:** *Two of our ships have been lost due to an accidental collision.* (key `exercise_ships_lost`)

## Triggered By (1)

Events that fire this event:

- [`diplomatic.1010`](https://www.stnewhorizons.org/ai/events/diplomatic.1010.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [`diplomatic.1010`](https://www.stnewhorizons.org/ai/events/diplomatic.1010.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`diplomatic.1010`](https://www.stnewhorizons.org/ai/events/diplomatic.1010.md)
- depth 1: [Fleet Maneuvers: Collisions](https://www.stnewhorizons.org/ai/events/diplomatic.1011.md) (`diplomatic.1011`)
- depth 1: [Fleet Maneuvers: Ships Lost](https://www.stnewhorizons.org/ai/events/diplomatic.1012.md) (`diplomatic.1012`) <- **this event**
- depth 1: [Fleet Maneuvers: Promising Officer](https://www.stnewhorizons.org/ai/events/diplomatic.1013.md) (`diplomatic.1013`)
- depth 1: [Fleet Maneuvers: Public Interest](https://www.stnewhorizons.org/ai/events/diplomatic.1014.md) (`diplomatic.1014`)
- depth 1: [Intelligence on \[From.Owner.GetSpeciesName\] Maneuvers](https://www.stnewhorizons.org/ai/events/diplomatic.1020.md) (`diplomatic.1020`)
- depth 2: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1021.md) (`diplomatic.1021`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1022.md) (`diplomatic.1022`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1023.md) (`diplomatic.1023`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1024.md) (`diplomatic.1024`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
