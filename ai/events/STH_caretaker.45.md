# Ambush

- **Type:** Event
- **ID:** `STH_caretaker.45`
- **Listed in:** [Events > STH_caretaker](groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.45](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.45)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Ambush (text key `STH_caretaker.45.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_groundBattle1` ([image](https://www.stnewhorizons.org/pictures/groundBattle1.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

As the ship approaches the target vessel the science officer picks up a large build-up of energy - the self destruct has been set! Unable to escape the full force of the shock wave the ship is only able to move a small distance away from the blast zone. Damage reports indicate that internal defences and communications are down. Suddenly the intruder alert alarm sounds!

The crew fight valiantly managing to wound a number of the attackers, but caught unaware and outnumbered the crew are unable to repel the invading aliens. As the doors to the bridge are breached, the captain has no choice to surrender to spare the lives of the crew.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set variable *"voyaging_leader_health"* = 10
- Set country flag *"VOY_fought_valiantly"*

## Options (1)

1. We put up a worthy fight, but we have no option.

## Option 1 of 1: We put up a worthy fight, but we have no option.

Button text key: `STH_caretaker.45.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_caretaker.47](STH_caretaker.47.md) after 28 days (random delay up to 7 days)
- **Target "voyaging ship leader":**
  - +500 Add Experience

### Triggers events

- [Marooned on a hostile planet](STH_caretaker.47.md) (`STH_caretaker.47`)

## Triggered By (1)

Events that fire this event:

- [Distress Call](STH_caretaker.41.md) (`STH_caretaker.41`) - via option 2 "Red Alert. We cannot take any risks."

## Triggers (1)

Events this event fires:

- [Marooned on a hostile planet](STH_caretaker.47.md) (`STH_caretaker.47`) - from option 1

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 11.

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
- depth 10: [Distress Call](STH_caretaker.41.md) (`STH_caretaker.41`)
- depth 11: [Ambush](STH_caretaker.45.md) (`STH_caretaker.45`) <- **this event**

## Flags set by this event

`VOY_fought_valiantly`

---

[Events index](index.md) | [All areas](../index.md)
