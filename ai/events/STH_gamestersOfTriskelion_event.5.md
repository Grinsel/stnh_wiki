# The Gamesters of Triskelion

- **Type:** Event
- **ID:** `STH_gamestersOfTriskelion_event.5`
- **Listed in:** [Events > STH_gamestersOfTriskelion_event](https://www.stnewhorizons.org/ai/events/groups/sth-gamestersoftriskelion-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamestersOfTriskelion_event&selectedEvent=STH_gamestersOfTriskelion_event.5](https://www.stnewhorizons.org/events.html?namespace=STH_gamestersOfTriskelion_event&selectedEvent=STH_gamestersOfTriskelion_event.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gamestersOfTriskelion_event` (faction: generic, category: anomaly, 22 events)
- **Title:** The Gamesters of Triskelion (text key `STH_gamestersOfTriskelion_event.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_gamestersOfTriskelion2` ([image](https://www.stnewhorizons.org/pictures/gamestersOfTriskelion2.webp))
- **Source file:** `STH_anomaly_gamestersOfTriskelion.txt`

## Description

The show of defiance does not move Galt, who simply nods to a sword-armed alien. The alien grabs the nearest of \[triskelion_enslaved_leader.GetName\]'s crew, an older male ensign, and with a quick slash of the sword cuts open his neck. The rest of the away team struggle, but are silenced as the Master Thrall booms:

'Perhaps the situation has been made clearer. Disobedience will not be tolerated!'

## Options (2)

1. We have no choice but to obey, for now.
2. We will NOT submit to slavery!

## Option 1 of 2: We have no choice but to obey, for now.

Button text key: `STH_gamestersOfTriskelion_event.5.a`

### Effects

- Tiny Fixed Unity Cost: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_gamestersOfTriskelion_event.7](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.7.md) after 2 days

### Triggers events

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.7.md) (`STH_gamestersOfTriskelion_event.7`)

## Option 2 of 2: We will NOT submit to slavery!

Button text key: `STH_gamestersOfTriskelion_event.5.b`

### Effects

- Tiny Fixed Unity Cost: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_gamestersOfTriskelion_event.6](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.6.md)

### Triggers events

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.6.md) (`STH_gamestersOfTriskelion_event.6`)

## Triggered By (1)

Events that fire this event:

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.4.md) (`STH_gamestersOfTriskelion_event.4`) - via option 1 "We will not submit to slavery."

## Triggers (2)

Events this event fires:

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.6.md) (`STH_gamestersOfTriskelion_event.6`) - from option 2
- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.7.md) (`STH_gamestersOfTriskelion_event.7`) - from option 1

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.3.md) (`STH_gamestersOfTriskelion_event.3`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.3.md) (`STH_gamestersOfTriskelion_event.3`)
- depth 1: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.4.md) (`STH_gamestersOfTriskelion_event.4`)
- depth 2: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.5.md) (`STH_gamestersOfTriskelion_event.5`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
