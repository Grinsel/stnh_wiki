# The Gamesters of Triskelion

- **Type:** Event
- **ID:** `STH_gamestersOfTriskelion_event.20`
- **Listed in:** [Events > STH_gamestersOfTriskelion_event](https://www.stnewhorizons.org/ai/events/groups/sth-gamestersoftriskelion-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamestersOfTriskelion_event&selectedEvent=STH_gamestersOfTriskelion_event.20](https://www.stnewhorizons.org/events.html?namespace=STH_gamestersOfTriskelion_event&selectedEvent=STH_gamestersOfTriskelion_event.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gamestersOfTriskelion_event` (faction: generic, category: anomaly, 22 events)
- **Title:** The Gamesters of Triskelion (text key `STH_gamestersOfTriskelion_event.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_gamestersOfTriskelion4` ([image](https://www.stnewhorizons.org/pictures/gamestersOfTriskelion4.webp))
- **Source file:** `STH_anomaly_gamestersOfTriskelion.txt`

## Description

'Now, do I have a business opportunity for you!' Captain \[triskelion_enslaved_leader.GetName\] says to the three brains, before talking at length of technology transfer opportunities, latinum ransoms the \[From.GetName\] would be willing to pay and vague threats to Triskelion should the crew not be returned to \[From.GetName\] space.

The brains are not convinced, and a flurry of lights can be seen as they argue among themselves as to the fastest way to kill \[triskelion_enslaved_leader.GetName\]. The Captain, seeing the argument is lost grabs at the closest jar but is held frozen in place somehow. A hum can be heard building until moments later an electrical surge arcs from the jar through to \[triskelion_enslaved_leader.GetName\], killing \[triskelion_enslaved_leader.GetHerHim\] instantly.

## Options (1)

1. This is a disaster!

## Option 1 of 1: This is a disaster!

Button text key: `STH_gamestersOfTriskelion_event.20.a`

### Effects

- Gain Influence -75
- **Target "triskelion enslaved leader":**
  - **Kill leader:**
    - Class: Scientist
    - Show Notification: **yes**

## Triggered By (1)

Events that fire this event:

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.19.md) (`STH_gamestersOfTriskelion_event.19`) - via option 1 "Let's make a deal!"

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.3.md) (`STH_gamestersOfTriskelion_event.3`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.3.md) (`STH_gamestersOfTriskelion_event.3`)
- depth 1: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.4.md) (`STH_gamestersOfTriskelion_event.4`)
- depth 2: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.7.md) (`STH_gamestersOfTriskelion_event.7`)
- depth 3: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.19.md) (`STH_gamestersOfTriskelion_event.19`)
- depth 4: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.20.md) (`STH_gamestersOfTriskelion_event.20`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
