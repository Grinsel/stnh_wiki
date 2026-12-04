# Zero Unsuccessful.

- **Type:** Event
- **ID:** `STH_prodigy.110`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.110](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.110)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** Zero Unsuccessful. (text key `STH_prodigy.110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_prodigy_return` ([image](https://www.stnewhorizons.org/pictures/prodigy_return.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description

The attempt to disable the Protostar was unsuccessful, the EMP burst was just not powerful enough to overcome the Protostar's shielding.

With no choice left Dal sets the auto-destruct and orders a full evacuation of their ship and home.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Set country flag *"prodigy_situation_protostar_destroyed"*
- **If the following is true:**
  - Country flag *"prodigy_situation_gwyn"* is set
- **Then do:**
  - Trigger event [STH_prodigy.111](https://www.stnewhorizons.org/ai/events/STH_prodigy.111.md)
- **Otherwise, if:**
  - Country flag *"prodigy_situation_leader_rescued"* is set
- **Then do:**
  - Trigger event [STH_prodigy.114](https://www.stnewhorizons.org/ai/events/STH_prodigy.114.md)
- **Otherwise:**
  - Trigger event [STH_prodigy.117](https://www.stnewhorizons.org/ai/events/STH_prodigy.117.md)

### Triggers events

- [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.111.md) (`STH_prodigy.111`)
- [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.114.md) (`STH_prodigy.114`)
- [Supernova Part II](https://www.stnewhorizons.org/ai/events/STH_prodigy.117.md) (`STH_prodigy.117`)

### Flags set

`prodigy_situation_protostar_destroyed`

## Triggered By (1)

Events that fire this event:

- [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.108.md) (`STH_prodigy.108`) - via option 1 "Fry the Protostar's systems."

## Triggers (3)

Events this event fires:

- [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.111.md) (`STH_prodigy.111`) - from option 1
- [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.114.md) (`STH_prodigy.114`) - from option 1
- [Supernova Part II](https://www.stnewhorizons.org/ai/events/STH_prodigy.117.md) (`STH_prodigy.117`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.101.md) (`STH_prodigy.101`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.101.md) (`STH_prodigy.101`)
- depth 1: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.108.md) (`STH_prodigy.108`)
- depth 2: [Zero Unsuccessful.](https://www.stnewhorizons.org/ai/events/STH_prodigy.110.md) (`STH_prodigy.110`) <- **this event**

## Flags set by this event

`prodigy_situation_protostar_destroyed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
