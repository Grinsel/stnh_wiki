# Supernova

- **Type:** Event
- **ID:** `STH_prodigy.105`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.105](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.105)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** Supernova (text key `STH_prodigy.105.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_prodigy_crew` ([image](https://www.stnewhorizons.org/pictures/prodigy_crew.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description

Jankom Pog knows that the Living Construct needs to open communication channels with the other vessels to spread its virus throughout the approaching fleet, if Jankom Pog can disable the Protostar's communication array then the damage could be limited and the number of reinforcements could be reduced significantly.

## Options (1)

1. Jankom Pog can do it!

## Option 1 of 1: Jankom Pog can do it!

Button text key: `STH_prodigy.105.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **90:**
      - **Modifier:**
        - `factor = 1000`
        - Global flag *"STH_canon_mode_on"* is set
      - Trigger event [STH_prodigy.106](https://www.stnewhorizons.org/ai/events/STH_prodigy.106.md)
    - **10:**
      - Trigger event [STH_prodigy.107](https://www.stnewhorizons.org/ai/events/STH_prodigy.107.md)

### Triggers events

- [Jankom Pog to the rescue](https://www.stnewhorizons.org/ai/events/STH_prodigy.106.md) (`STH_prodigy.106`)
- [Jankom Pog Defeated](https://www.stnewhorizons.org/ai/events/STH_prodigy.107.md) (`STH_prodigy.107`)

## Triggered By (3)

Events that fire this event:

- [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.101.md) (`STH_prodigy.101`) - via option 1 "The Diviner is here."
- [Drednok Defeated](https://www.stnewhorizons.org/ai/events/STH_prodigy.103.md) (`STH_prodigy.103`) - via option 1 "Understood."
- [STH_prodigy.11043.name](https://www.stnewhorizons.org/ai/events/STH_prodigy.104.md) (`STH_prodigy.104`) - via option 1 "Understood."

## Triggers (2)

Events this event fires:

- [Jankom Pog to the rescue](https://www.stnewhorizons.org/ai/events/STH_prodigy.106.md) (`STH_prodigy.106`) - from option 1
- [Jankom Pog Defeated](https://www.stnewhorizons.org/ai/events/STH_prodigy.107.md) (`STH_prodigy.107`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.101.md) (`STH_prodigy.101`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.101.md) (`STH_prodigy.101`)
- depth 1: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.105.md) (`STH_prodigy.105`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
