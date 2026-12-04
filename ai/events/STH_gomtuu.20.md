# Gomtuu departs unhappy

- **Type:** Event
- **ID:** `STH_gomtuu.20`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.20](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gomtuu` (faction: generic, category: misc, 34 events)
- **Title:** Gomtuu departs unhappy (text key `STH_gomtuu.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:GomtuuPlanet`
- **Picture:** `sth_GFX_evt_gomtuu` ([image](https://www.stnewhorizons.org/pictures/gomtuu.webp))
- **Source file:** `STH_gomtuu_events.txt`

## Description

Unsatisfied with events that have taken place, Gomtuu powers up its Bio-drive and prepares to depart the system. The investigating crew receive no further word from the creature which promptly departs at high warp.

Our long range scans can find no trace of Gomtuu. It looks like it has gone for good, leaving us with only the scans taken whilst it was here.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_gomtuu_flees_unhappy"*

## Options (1)

1. Farewell.

## Option 1 of 1: Farewell.

Button text key: `STH_gomtuu.20.a`

### Effects

- **Target "gomtuu fleet":**
  - Trigger event [STH_gomtuu.100](https://www.stnewhorizons.org/ai/events/STH_gomtuu.100.md) after 7 days
  - Set Event Locked: **no**
- **The owner:**
  - Large Plus Fixed Engineering Reward: **yes**

### Triggers events

- [`STH_gomtuu.100`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.100.md)

## Triggered By (1)

Events that fire this event:

- [Pirates defeated](https://www.stnewhorizons.org/ai/events/STH_gomtuu.17.md) (`STH_gomtuu.17`) - via option 2 "What will happen next?"

## Triggers (1)

Events this event fires:

- [`STH_gomtuu.100`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.100.md) - from option 1

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md)
- depth 1: [Tin Man found safe](https://www.stnewhorizons.org/ai/events/STH_gomtuu.8.md) (`STH_gomtuu.8`)
- depth 2: [Gomtuu seeks revenge](https://www.stnewhorizons.org/ai/events/STH_gomtuu.19.md) (`STH_gomtuu.19`)
- depth 3: [Pirates defeated](https://www.stnewhorizons.org/ai/events/STH_gomtuu.17.md) (`STH_gomtuu.17`)
- depth 4: [Gomtuu departs unhappy](https://www.stnewhorizons.org/ai/events/STH_gomtuu.20.md) (`STH_gomtuu.20`) <- **this event**

## Flags set by this event

`sth_gomtuu_flees_unhappy`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
