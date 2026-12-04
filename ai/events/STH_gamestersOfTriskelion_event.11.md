# The Gamesters of Triskelion

- **Type:** Event
- **ID:** `STH_gamestersOfTriskelion_event.11`
- **Listed in:** [Events > STH_gamestersOfTriskelion_event](https://www.stnewhorizons.org/ai/events/groups/sth-gamestersoftriskelion-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamestersOfTriskelion_event&selectedEvent=STH_gamestersOfTriskelion_event.11](https://www.stnewhorizons.org/events.html?namespace=STH_gamestersOfTriskelion_event&selectedEvent=STH_gamestersOfTriskelion_event.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gamestersOfTriskelion_event` (faction: generic, category: anomaly, 22 events)
- **Title:** The Gamesters of Triskelion (text key `STH_gamestersOfTriskelion_event.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_gamestersOfTriskelion4` ([image](https://www.stnewhorizons.org/pictures/gamestersOfTriskelion4.webp))
- **Source file:** `STH_anomaly_gamestersOfTriskelion.txt`

## Description

The three Providers talk rapidly between themselves, each showing some interest in the Captain's offer. After a several minutes the jars announce to Captain \[triskelion_enslaved_leader.GetName\]:

'Very well. You shall face our strongest warriors, in odds stacked heavily against you. If you win, we will set you free'.

And with that a blinding light fills the hall and \[triskelion_enslaved_leader.GetName\] is beamed back to the surface training grounds.

## Options (1)

1. We shall fight.

## Option 1 of 1: We shall fight.

Button text key: `STH_gamestersOfTriskelion_event.11.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **35:**
      - Trigger event [STH_gamestersOfTriskelion_event.12](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.12.md)
    - **65:**
      - Trigger event [STH_gamestersOfTriskelion_event.13](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.13.md)

### Triggers events

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.12.md) (`STH_gamestersOfTriskelion_event.12`)
- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.13.md) (`STH_gamestersOfTriskelion_event.13`)

## Triggered By (1)

Events that fire this event:

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.9.md) (`STH_gamestersOfTriskelion_event.9`) - via option 1 "Let us fight for our freedom!"

## Triggers (2)

Events this event fires:

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.12.md) (`STH_gamestersOfTriskelion_event.12`) - from option 1
- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.13.md) (`STH_gamestersOfTriskelion_event.13`) - from option 1

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.3.md) (`STH_gamestersOfTriskelion_event.3`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.3.md) (`STH_gamestersOfTriskelion_event.3`)
- depth 1: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.4.md) (`STH_gamestersOfTriskelion_event.4`)
- depth 2: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.7.md) (`STH_gamestersOfTriskelion_event.7`)
- depth 3: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.8.md) (`STH_gamestersOfTriskelion_event.8`)
- depth 4: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.9.md) (`STH_gamestersOfTriskelion_event.9`)
- depth 5: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.11.md) (`STH_gamestersOfTriskelion_event.11`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
