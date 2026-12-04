# Distress Call

- **Type:** Event
- **ID:** `STH_caretaker.41`
- **Listed in:** [Events > STH_caretaker](groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.41](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.41)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Distress Call (text key `STH_caretaker.41.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_voyagerWarp` ([image](https://www.stnewhorizons.org/pictures/voyagerWarp.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

Long range scans have detected a distress call coming from deeper within the nearby system, the ship reports that it has been under attack and is drifting out of control, they have a VIP passenger onboard with expert local knowledge and will defend themselves if needed.

## Options (2)

1. Set a course, but go in easy. We don't want to provoke a new fight.
2. Red Alert. We cannot take any risks.

## Option 1 of 2: Set a course, but go in easy. We don't want to provoke a new fight.

Button text key: `STH_caretaker.41.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - Trigger event [STH_caretaker.42](STH_caretaker.42.md)
    - **20:**
      - Trigger event [STH_caretaker.43](STH_caretaker.43.md)
    - **20:**
      - Trigger event [STH_caretaker.44](STH_caretaker.44.md)

### Triggers events

- [Ambush](STH_caretaker.42.md) (`STH_caretaker.42`)
- [Ambush](STH_caretaker.43.md) (`STH_caretaker.43`)
- [Ambush](STH_caretaker.44.md) (`STH_caretaker.44`)

## Option 2 of 2: Red Alert. We cannot take any risks.

Button text key: `STH_caretaker.41.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **40:**
      - Trigger event [STH_caretaker.45](STH_caretaker.45.md)
    - **60:**
      - Trigger event [STH_caretaker.46](STH_caretaker.46.md)

### Triggers events

- [Ambush](STH_caretaker.45.md) (`STH_caretaker.45`)
- [Ambush](STH_caretaker.46.md) (`STH_caretaker.46`)

## Triggered By (1)

Events that fire this event:

- [Basics](STH_caretaker.40.md) (`STH_caretaker.40`) - via option 1 "Maintain course and heading."

## Triggers (5)

Events this event fires:

- [Ambush](STH_caretaker.42.md) (`STH_caretaker.42`) - from option 1
- [Ambush](STH_caretaker.43.md) (`STH_caretaker.43`) - from option 1
- [Ambush](STH_caretaker.44.md) (`STH_caretaker.44`) - from option 1
- [Ambush](STH_caretaker.45.md) (`STH_caretaker.45`) - from option 2
- [Ambush](STH_caretaker.46.md) (`STH_caretaker.46`) - from option 2

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](STH_caretaker.16.md) (`STH_caretaker.16`)
- depth 7: [`STH_caretaker.17`](STH_caretaker.17.md)
- depth 8: [The adventure continues](STH_caretaker.18.md) (`STH_caretaker.18`)
- depth 9: [Basics](STH_caretaker.40.md) (`STH_caretaker.40`)
- depth 10: [Distress Call](STH_caretaker.41.md) (`STH_caretaker.41`) <- **this event**

---

[Events index](index.md) | [All areas](../index.md)
