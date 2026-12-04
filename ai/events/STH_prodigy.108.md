# Supernova

- **Type:** Event
- **ID:** `STH_prodigy.108`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.108](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.108)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** Supernova (text key `STH_prodigy.108.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_prodigy_crew` ([image](https://www.stnewhorizons.org/pictures/prodigy_crew.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description

On the Bridge of the USS Protostar Zero hears the thoughts in Dal's head before he vocalizes it, the only way to prevent the Construct Virus from spreading is to destroy the Protostar and everyone onboard. An idea springs into Zero's mind, the Protostar need not be destroyed if Zero can trigger an electromagnetic surge to shut down all of the Protostar's systems in a single event.

## Options (1)

1. Fry the Protostar's systems.

## Option 1 of 1: Fry the Protostar's systems.

Button text key: `STH_prodigy.108.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **90:**
      - **Modifier:**
        - `factor = 1000`
        - Global flag *"STH_canon_mode_on"* is set
      - Trigger event [STH_prodigy.109](https://www.stnewhorizons.org/ai/events/STH_prodigy.109.md)
    - **10:**
      - Trigger event [STH_prodigy.110](https://www.stnewhorizons.org/ai/events/STH_prodigy.110.md)

### Triggers events

- [Zero Successful](https://www.stnewhorizons.org/ai/events/STH_prodigy.109.md) (`STH_prodigy.109`)
- [Zero Unsuccessful.](https://www.stnewhorizons.org/ai/events/STH_prodigy.110.md) (`STH_prodigy.110`)

## Triggered By (5)

Events that fire this event:

- [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.101.md) (`STH_prodigy.101`) - via option 1 "The Diviner is here."
- [Drednok Defeated](https://www.stnewhorizons.org/ai/events/STH_prodigy.103.md) (`STH_prodigy.103`) - via option 1 "Understood."
- [STH_prodigy.11043.name](https://www.stnewhorizons.org/ai/events/STH_prodigy.104.md) (`STH_prodigy.104`) - via option 1 "Understood."
- [Jankom Pog to the rescue](https://www.stnewhorizons.org/ai/events/STH_prodigy.106.md) (`STH_prodigy.106`) - via option 1 "Understood."
- [Jankom Pog Defeated](https://www.stnewhorizons.org/ai/events/STH_prodigy.107.md) (`STH_prodigy.107`) - via option 1 "Understood."

## Triggers (2)

Events this event fires:

- [Zero Successful](https://www.stnewhorizons.org/ai/events/STH_prodigy.109.md) (`STH_prodigy.109`) - from option 1
- [Zero Unsuccessful.](https://www.stnewhorizons.org/ai/events/STH_prodigy.110.md) (`STH_prodigy.110`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.101.md) (`STH_prodigy.101`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.101.md) (`STH_prodigy.101`)
- depth 1: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.108.md) (`STH_prodigy.108`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
