# Marooned on a hostile planet

- **Type:** Event
- **ID:** `STH_caretaker.47`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.47](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.47)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Marooned on a hostile planet (text key `STH_caretaker.47.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_caretakerPlanet` ([image](https://www.stnewhorizons.org/pictures/caretakerPlanet.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

The crew look on as their attacker's limp away with their damaged ship, having been marooned on this strange and hostile planet. A wave of fear ripples through the remaining crew and the distant rumble of a very active volcano can be heard in the distance, \[intrepidAdmiral.GetName\] knows that the only hope the crew has, is to keep moving and seek out the essentials. Knowing that volunteers will be few, it is time to make a decision on who to send on a scouting mission, that could very well determine the fate of all under their command.

## Options (3)

1. Send the Science Officer.
2. Send the Captain.
3. Send our new alien recruit.

## Option 1 of 3: Send the Science Officer.

Button text key: `STH_caretaker.47.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - Trigger event [STH_caretaker.48](https://www.stnewhorizons.org/ai/events/STH_caretaker.48.md)
    - **20:**
      - Trigger event [STH_caretaker.49](https://www.stnewhorizons.org/ai/events/STH_caretaker.49.md)
    - **20:**
      - Trigger event [STH_caretaker.50](https://www.stnewhorizons.org/ai/events/STH_caretaker.50.md)

### Triggers events

- [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.48.md) (`STH_caretaker.48`)
- [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.49.md) (`STH_caretaker.49`)
- [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.50.md) (`STH_caretaker.50`)

## Option 2 of 3: Send the Captain.

Button text key: `STH_caretaker.47.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - Trigger event [STH_caretaker.51](https://www.stnewhorizons.org/ai/events/STH_caretaker.51.md)
    - **40:**
      - Trigger event [STH_caretaker.52](https://www.stnewhorizons.org/ai/events/STH_caretaker.52.md)

### Triggers events

- [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.51.md) (`STH_caretaker.51`)
- [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.52.md) (`STH_caretaker.52`)

## Option 3 of 3: Send our new alien recruit.

Button text key: `STH_caretaker.47.c`

### Shows if

The option is only shown if:

- **Not:** Country flag *"delta_alien_dead"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_caretaker.53](https://www.stnewhorizons.org/ai/events/STH_caretaker.53.md)
    - **50:**
      - Trigger event [STH_caretaker.54](https://www.stnewhorizons.org/ai/events/STH_caretaker.54.md)

### Triggers events

- [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.53.md) (`STH_caretaker.53`)
- [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.54.md) (`STH_caretaker.54`)

## Triggered By (5)

Events that fire this event:

- [Ambush](https://www.stnewhorizons.org/ai/events/STH_caretaker.42.md) (`STH_caretaker.42`) - via option 1 "Surrender."
- [Ambush](https://www.stnewhorizons.org/ai/events/STH_caretaker.43.md) (`STH_caretaker.43`) - via option 1 "We fought valiantly, but we must surrender."
- [Ambush](https://www.stnewhorizons.org/ai/events/STH_caretaker.44.md) (`STH_caretaker.44`) - via option 1 "Despite striking some blows, we have to surrender."
- [Ambush](https://www.stnewhorizons.org/ai/events/STH_caretaker.45.md) (`STH_caretaker.45`) - via option 1 "We put up a worthy fight, but we have no option."
- [Ambush](https://www.stnewhorizons.org/ai/events/STH_caretaker.46.md) (`STH_caretaker.46`) - via option 1 "We have no option but surrender."

## Triggers (7)

Events this event fires:

- [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.48.md) (`STH_caretaker.48`) - from option 1
- [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.49.md) (`STH_caretaker.49`) - from option 1
- [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.50.md) (`STH_caretaker.50`) - from option 1
- [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.51.md) (`STH_caretaker.51`) - from option 2
- [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.52.md) (`STH_caretaker.52`) - from option 2
- [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.53.md) (`STH_caretaker.53`) - from option 3
- [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.54.md) (`STH_caretaker.54`) - from option 3

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 12.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](https://www.stnewhorizons.org/ai/events/STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](https://www.stnewhorizons.org/ai/events/STH_caretaker.16.md) (`STH_caretaker.16`)
- depth 7: [`STH_caretaker.17`](https://www.stnewhorizons.org/ai/events/STH_caretaker.17.md)
- depth 8: [The adventure continues](https://www.stnewhorizons.org/ai/events/STH_caretaker.18.md) (`STH_caretaker.18`)
- depth 9: [Basics](https://www.stnewhorizons.org/ai/events/STH_caretaker.40.md) (`STH_caretaker.40`)
- depth 10: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_caretaker.41.md) (`STH_caretaker.41`)
- depth 11: [Ambush](https://www.stnewhorizons.org/ai/events/STH_caretaker.42.md) (`STH_caretaker.42`)
- depth 12: [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.47.md) (`STH_caretaker.47`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
