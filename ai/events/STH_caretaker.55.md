# Marooned on a hostile planet

- **Type:** Event
- **ID:** `STH_caretaker.55`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.55](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.55)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Marooned on a hostile planet (text key `STH_caretaker.55.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_caretakerPlanet` ([image](https://www.stnewhorizons.org/pictures/caretakerPlanet.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

With the food situation dealt with, attention turns to the darkening skies and rapidly cooling temperatures, finding shelter becomes the priority! A nearby mountain range seems to offer hope in the form of a cave formation, but there is no indication of whether anything more sinister resides within those dark tunnels. Once again the Captain is forced to make a decision on who to send into the darkness.

## Options (3)

1. It is not worth the risk.
2. The Captain volunteers.
3. Send the Science Officer.

## Option 1 of 3: It is not worth the risk.

Button text key: `STH_caretaker.55.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - Trigger event [STH_caretaker.56](https://www.stnewhorizons.org/ai/events/STH_caretaker.56.md)
    - **20:**
      - Trigger event [STH_caretaker.57](https://www.stnewhorizons.org/ai/events/STH_caretaker.57.md)

### Triggers events

- [Marooned - looking for shelter](https://www.stnewhorizons.org/ai/events/STH_caretaker.56.md) (`STH_caretaker.56`)
- [Marooned - looking for shelter](https://www.stnewhorizons.org/ai/events/STH_caretaker.57.md) (`STH_caretaker.57`)

## Option 2 of 3: The Captain volunteers.

Button text key: `STH_caretaker.55.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **40:**
      - Trigger event [STH_caretaker.58](https://www.stnewhorizons.org/ai/events/STH_caretaker.58.md)
    - **60:**
      - Trigger event [STH_caretaker.59](https://www.stnewhorizons.org/ai/events/STH_caretaker.59.md)

### Triggers events

- [Marooned - looking for shelter](https://www.stnewhorizons.org/ai/events/STH_caretaker.58.md) (`STH_caretaker.58`)
- [Marooned - looking for shelter](https://www.stnewhorizons.org/ai/events/STH_caretaker.59.md) (`STH_caretaker.59`)

## Option 3 of 3: Send the Science Officer.

Button text key: `STH_caretaker.55.c`

### Shows if

The option is only shown if:

- **Not:** Country flag *"VOY_crew_science_dead"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **40:**
      - Trigger event [STH_caretaker.60](https://www.stnewhorizons.org/ai/events/STH_caretaker.60.md)
    - **60:**
      - Trigger event [STH_caretaker.61](https://www.stnewhorizons.org/ai/events/STH_caretaker.61.md)

### Triggers events

- [Marooned - looking for shelter](https://www.stnewhorizons.org/ai/events/STH_caretaker.60.md) (`STH_caretaker.60`)
- [Marooned - looking for shelter](https://www.stnewhorizons.org/ai/events/STH_caretaker.61.md) (`STH_caretaker.61`)

## Triggered By (5)

Events that fire this event:

- [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.50.md) (`STH_caretaker.50`) - via option 1 "Oh no!"
- [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.51.md) (`STH_caretaker.51`) - via option 1 "Fantastic."
- [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.52.md) (`STH_caretaker.52`) - via option 1 "Disappointing."
- [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.53.md) (`STH_caretaker.53`) - via option 1 "Oh no!"
- [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.54.md) (`STH_caretaker.54`) - via option 1 "Fantastic."

## Triggers (6)

Events this event fires:

- [Marooned - looking for shelter](https://www.stnewhorizons.org/ai/events/STH_caretaker.56.md) (`STH_caretaker.56`) - from option 1
- [Marooned - looking for shelter](https://www.stnewhorizons.org/ai/events/STH_caretaker.57.md) (`STH_caretaker.57`) - from option 1
- [Marooned - looking for shelter](https://www.stnewhorizons.org/ai/events/STH_caretaker.58.md) (`STH_caretaker.58`) - from option 2
- [Marooned - looking for shelter](https://www.stnewhorizons.org/ai/events/STH_caretaker.59.md) (`STH_caretaker.59`) - from option 2
- [Marooned - looking for shelter](https://www.stnewhorizons.org/ai/events/STH_caretaker.60.md) (`STH_caretaker.60`) - from option 3
- [Marooned - looking for shelter](https://www.stnewhorizons.org/ai/events/STH_caretaker.61.md) (`STH_caretaker.61`) - from option 3

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 14.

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
- depth 12: [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.47.md) (`STH_caretaker.47`)
- depth 13: [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.50.md) (`STH_caretaker.50`)
- depth 14: [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.55.md) (`STH_caretaker.55`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
