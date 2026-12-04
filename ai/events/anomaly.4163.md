# Cryopod Warrior

- **Type:** Event
- **ID:** `anomaly.4163`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4163](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4163)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Cryopod Warrior (text key `anomaly.4157.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `event_target:HomePlanet`
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

"Farewell, captor. Try and learn from what happened to my people, lest we meet again and you too have ended up to be the last of your kind."

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Cryo Pod Planet
    - Remove planet flag *"cryo_pod_planet"*
  - Remove country flag *"suspected_assholes"*
  - Remove country flag *"suspected_angels"*

## Options (2)

1. Farewell.
2. Get out!

## Option 1 of 2: Farewell.

Button text key: `anomaly.4163.a`

### Shows if

The option is only shown if:

- **None of these:**
  - Has **Fanatic Xenophobe** ethic
  - Has **Xenophobe** ethic

## Option 2 of 2: Get out!

Button text key: `anomaly.4163.b`

### Shows if

The option is only shown if:

- Has **Fanatic Xenophobe** ethic
- Has **Xenophobe** ethic

## Triggered By (2)

Events that fire this event:

- [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4158.md) (`anomaly.4158`) - via option 9 "Leave. Your fate is your own.", option 10 "You are of no use to us. Leave!"
- [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4159.md) (`anomaly.4159`) - via option 9 "Leave. Your fate is your own.", option 10 "You are of no use to us. Leave!"

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4157.md) (`anomaly.4157`)
- depth 3: [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4158.md) (`anomaly.4158`)
- depth 4: [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4163.md) (`anomaly.4163`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
