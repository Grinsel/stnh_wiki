# Aunt Adah's Farm

- **Type:** Event
- **ID:** `STH_caretaker.11`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.11](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Aunt Adah's Farm (text key `STH_caretaker.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_caretakerBanjo` ([image](https://www.stnewhorizons.org/pictures/caretakerBanjo.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

The crew wakes up on a tranquil farmhouse scene, the only other person in sight is an old man playing the banjo.

He explains that he is here to undo a wrong caused many years ago, but that you cannot help him and he must continue his work before time runs out.

Before the Captain can ask any more questions the crew are returned to the Ship, where sensors have picked up a small unidentified vessel being chased by three more powerful ships.

## Options (1)

1. On screen.

## Option 1 of 1: On screen.

Button text key: `STH_caretaker.11.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_caretaker.13](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) after 7 days
  - Set country flag *"VOY_health_good"*

### Triggers events

- [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`)

### Flags set

`VOY_health_good`

## Triggered By (1)

Events that fire this event:

- [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`) - via option 1 "Open hailing frequencies, it holds the answers."

## Triggers (1)

Events this event fires:

- [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`) - from option 1

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`) <- **this event**

## Flags set by this event

`VOY_health_good`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
