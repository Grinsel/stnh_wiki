# Cryopod Warrior

- **Type:** Event
- **ID:** `anomaly.4160`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4160](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4160)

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

"Your words, and your civilization speaks to me, captor. I will join you, in hopes that you will learn from my people's mistakes.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Cryo Pod Planet
    - Remove planet flag *"cryo_pod_planet"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- **Create a new leader:**
  - Class: General
  - Species: Event Target:AlienWarriorSpecies
  - Name: NAME Majula The Bearer
  - +5 Skill
  - Event Leader: **yes**

## Triggered By (2)

Events that fire this event:

- [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4158.md) (`anomaly.4158`) - via option 7 "Will you join us?"
- [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4159.md) (`anomaly.4159`) - via option 7 "Will you join us?"

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4157.md) (`anomaly.4157`)
- depth 3: [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4158.md) (`anomaly.4158`)
- depth 4: [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4160.md) (`anomaly.4160`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
