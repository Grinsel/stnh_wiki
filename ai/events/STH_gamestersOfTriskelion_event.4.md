# The Gamesters of Triskelion

- **Type:** Event
- **ID:** `STH_gamestersOfTriskelion_event.4`
- **Listed in:** [Events > STH_gamestersOfTriskelion_event](https://www.stnewhorizons.org/ai/events/groups/sth-gamestersoftriskelion-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamestersOfTriskelion_event&selectedEvent=STH_gamestersOfTriskelion_event.4](https://www.stnewhorizons.org/events.html?namespace=STH_gamestersOfTriskelion_event&selectedEvent=STH_gamestersOfTriskelion_event.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gamestersOfTriskelion_event` (faction: generic, category: anomaly, 22 events)
- **Title:** The Gamesters of Triskelion (text key `STH_gamestersOfTriskelion_event.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_gamestersOfTriskelion2` ([image](https://www.stnewhorizons.org/pictures/gamestersOfTriskelion2.webp))
- **Source file:** `STH_anomaly_gamestersOfTriskelion.txt`

## Description

Captain \[triskelion_enslaved_leader.GetName\] and \[triskelion_enslaved_leader.GetHerHis\] away team awake from unconsciousness to find themselves transported to an unknown world. The sun in the sky betrays that they are no longer on \[triskelion_original_planet.GetName\], and strange desert vegetation dots the landscape.

Moments after composing themselves, the away team is beset by a group of aliens armed with primitive swords and wearing simple, cloth tunics. Energy weapons prove ineffective in the local environment, their batteries drained, and the team is quickly overpowered.

The away team are led through the desert to the entrance of a city encircled by a great stone wall. A bald figure awaits them, clothed in a black and red robe.

'I am Galt, Master Thrall of Triskelion, this world.' he says to \[triskelion_enslaved_leader.GetName\]. 'You are to be commended for your fighting spirit. The Providers will make good use of you...'

## Options (2)

1. We will not submit to slavery.
2. We have no choice but to obey, for now.

## Option 1 of 2: We will not submit to slavery.

Button text key: `STH_gamestersOfTriskelion_event.4.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_gamestersOfTriskelion_event.5](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.5.md) after 1 days

### Triggers events

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.5.md) (`STH_gamestersOfTriskelion_event.5`)

## Option 2 of 2: We have no choice but to obey, for now.

Button text key: `STH_gamestersOfTriskelion_event.4.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_gamestersOfTriskelion_event.7](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.7.md) after 1 days

### Triggers events

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.7.md) (`STH_gamestersOfTriskelion_event.7`)

## Triggered By (1)

Events that fire this event:

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.3.md) (`STH_gamestersOfTriskelion_event.3`) - via option 1 "This is a disaster!"

## Triggers (2)

Events this event fires:

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.5.md) (`STH_gamestersOfTriskelion_event.5`) - from option 1
- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.7.md) (`STH_gamestersOfTriskelion_event.7`) - from option 2

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.3.md) (`STH_gamestersOfTriskelion_event.3`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.3.md) (`STH_gamestersOfTriskelion_event.3`)
- depth 1: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.4.md) (`STH_gamestersOfTriskelion_event.4`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
