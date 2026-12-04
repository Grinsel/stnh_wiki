# Welcome to the Delta Quadrant

- **Type:** Event
- **ID:** `STH_caretaker.10`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.10](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Welcome to the Delta Quadrant (text key `STH_caretaker.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_caretakerArray` ([image](https://www.stnewhorizons.org/pictures/caretakerArray.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Over the sound of alarms the Captain calls for a status report, as a crewman rushes to console.

'The ship has sustained minimal damage but Sir - our sensors are suggesting that we are over 70,000 light years from our last known location - in the Delta Quadrant!' they stammer, as the viewscreen begins to flicker.

As the viewscreen is restored the image of a giant space structure fills the screen, which appears to be uninterested by the new arrival - it's focus instead rests unblinkingly upon a small barren planet.

## Description variant 2 of 2

Over the sound of alarms the Captain calls for a status report, as a crewman rushes to console.

'The ship has sustained major damage but Sir - our sensors are suggesting that we are over 70,000 light years from our last known location - in the Delta Quadrant!' they stammer, as the viewscreen begins to flicker.

As the viewscreen is restored the image of a giant space structure fills the screen, which appears to be uninterested by the new arrival - it's focus instead rests unblinkingly upon a small barren planet.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"VOY_DELTA_Q"*

## Options (2)

1. Open hailing frequencies, it holds the answers.
2. Red Alert, we will force answers from the station.

## Option 1 of 2: Open hailing frequencies, it holds the answers.

Button text key: `STH_caretaker.10.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_caretaker.11](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) after 2 days

### Triggers events

- [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)

## Option 2 of 2: Red Alert, we will force answers from the station.

Button text key: `STH_caretaker.10.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_caretaker.12](https://www.stnewhorizons.org/ai/events/STH_caretaker.12.md) after 1 days
  - Set country flag *"VOY_health_destroyed"*

### Triggers events

- [Open Fire on the Caretaker Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.12.md) (`STH_caretaker.12`)

### Flags set

`VOY_health_destroyed`

## Triggered By (2)

Events that fire this event:

- [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`) - via option 1 "Brace for impact!", option 2 "Brace for impact!", option 3 "Brace for impact!"
- [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.4.md) (`STH_caretaker.4`) - via option 1 "Prepare for impact!", option 2 "Prepare for impact!", option 3 "Prepare for impact!"

## Triggers (2)

Events this event fires:

- [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`) - from option 1
- [Open Fire on the Caretaker Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.12.md) (`STH_caretaker.12`) - from option 2

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`) <- **this event**

## Flags set by this event

`VOY_DELTA_Q`, `VOY_health_destroyed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
