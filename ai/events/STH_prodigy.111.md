# Supernova

- **Type:** Event
- **ID:** `STH_prodigy.111`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.111](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.111)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** Supernova (text key `STH_prodigy.111.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_prodigy_return` ([image](https://www.stnewhorizons.org/pictures/prodigy_return.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description

Gwyn can sense her father's presence onboard the Protostar as he stalks Dal on the bridge, Gwyn leaps forward and uses her heirloom to deflect the Diviner's attack against her friend. The two warriors begin to battle, Gwyn fully aware that should she lose nothing will be able to stop the Diviner and the Order's plans for revenge.

## Options (1)

1. Fight the Diviner.

## Option 1 of 1: Fight the Diviner.

Button text key: `STH_prodigy.111.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **80:**
      - **Modifier:**
        - `factor = 1000`
        - Global flag *"STH_canon_mode_on"* is set
      - Trigger event [STH_prodigy.112](https://www.stnewhorizons.org/ai/events/STH_prodigy.112.md)
    - **20:**
      - Trigger event [STH_prodigy.113](https://www.stnewhorizons.org/ai/events/STH_prodigy.113.md)

### Triggers events

- [The Diviner Defeated](https://www.stnewhorizons.org/ai/events/STH_prodigy.112.md) (`STH_prodigy.112`)
- [The Diviner Victorious](https://www.stnewhorizons.org/ai/events/STH_prodigy.113.md) (`STH_prodigy.113`)

## Triggered By (7)

Events that fire this event:

- [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.101.md) (`STH_prodigy.101`) - via option 1 "The Diviner is here."
- [Drednok Defeated](https://www.stnewhorizons.org/ai/events/STH_prodigy.103.md) (`STH_prodigy.103`) - via option 1 "Understood."
- [STH_prodigy.11043.name](https://www.stnewhorizons.org/ai/events/STH_prodigy.104.md) (`STH_prodigy.104`) - via option 1 "Understood."
- [Jankom Pog to the rescue](https://www.stnewhorizons.org/ai/events/STH_prodigy.106.md) (`STH_prodigy.106`) - via option 1 "Understood."
- [Jankom Pog Defeated](https://www.stnewhorizons.org/ai/events/STH_prodigy.107.md) (`STH_prodigy.107`) - via option 1 "Understood."
- [Zero Successful](https://www.stnewhorizons.org/ai/events/STH_prodigy.109.md) (`STH_prodigy.109`) - via option 1 "Understood."
- [Zero Unsuccessful.](https://www.stnewhorizons.org/ai/events/STH_prodigy.110.md) (`STH_prodigy.110`) - via option 1 "Understood."

## Triggers (2)

Events this event fires:

- [The Diviner Defeated](https://www.stnewhorizons.org/ai/events/STH_prodigy.112.md) (`STH_prodigy.112`) - from option 1
- [The Diviner Victorious](https://www.stnewhorizons.org/ai/events/STH_prodigy.113.md) (`STH_prodigy.113`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.101.md) (`STH_prodigy.101`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.101.md) (`STH_prodigy.101`)
- depth 1: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.111.md) (`STH_prodigy.111`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
