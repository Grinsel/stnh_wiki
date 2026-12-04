# The Gamesters of Triskelion

- **Type:** Event
- **ID:** `STH_gamestersOfTriskelion_event.7`
- **Listed in:** [Events > STH_gamestersOfTriskelion_event](https://www.stnewhorizons.org/ai/events/groups/sth-gamestersoftriskelion-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamestersOfTriskelion_event&selectedEvent=STH_gamestersOfTriskelion_event.7](https://www.stnewhorizons.org/events.html?namespace=STH_gamestersOfTriskelion_event&selectedEvent=STH_gamestersOfTriskelion_event.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gamestersOfTriskelion_event` (faction: generic, category: anomaly, 22 events)
- **Title:** The Gamesters of Triskelion (text key `STH_gamestersOfTriskelion_event.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_gamestersOfTriskelion2` ([image](https://www.stnewhorizons.org/pictures/gamestersOfTriskelion2.webp))
- **Source file:** `STH_anomaly_gamestersOfTriskelion.txt`

## Description

The Captain agrees to submit and the away team is led through the gates of the city into a square of stone barracks, where they are stripped of their uniforms and weapons and clothed in the same cloth tunics the aliens wear.

A day passes and they are met again by the Galt.

'You will train yourselves for combat. Armed, unarmed, single and in groups. This you will do for the will of The Providers. Serve and you may live.'

The group is then split up and led away to a series of training grounds littered throughout the city.

## Options (3)

1. We will train, but escape is our goal.
2. We will train, no enemy will defeat us.
3. We must be able to strike a bargain!

## Option 1 of 3: We will train, but escape is our goal.

Button text key: `STH_gamestersOfTriskelion_event.7.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_gamestersOfTriskelion_event.8](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.8.md) after 14 days

### Triggers events

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.8.md) (`STH_gamestersOfTriskelion_event.8`)

## Option 2 of 3: We will train, no enemy will defeat us.

Button text key: `STH_gamestersOfTriskelion_event.7.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_gamestersOfTriskelion_event.14](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.14.md) after 14 days

### Triggers events

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.14.md) (`STH_gamestersOfTriskelion_event.14`)

## Option 3 of 3: We must be able to strike a bargain!

Button text key: `STH_gamestersOfTriskelion_event.7.c`

### Shows if

The option is only shown if:

- Has **Fanatic Materialist** ethic OR Has **Materialist** ethic

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_gamestersOfTriskelion_event.19](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.19.md) after 7 days

### Triggers events

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.19.md) (`STH_gamestersOfTriskelion_event.19`)

## Triggered By (2)

Events that fire this event:

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.4.md) (`STH_gamestersOfTriskelion_event.4`) - via option 2 "We have no choice but to obey, for now."
- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.5.md) (`STH_gamestersOfTriskelion_event.5`) - via option 1 "We have no choice but to obey, for now."

## Triggers (3)

Events this event fires:

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.8.md) (`STH_gamestersOfTriskelion_event.8`) - from option 1
- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.14.md) (`STH_gamestersOfTriskelion_event.14`) - from option 2
- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.19.md) (`STH_gamestersOfTriskelion_event.19`) - from option 3

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.3.md) (`STH_gamestersOfTriskelion_event.3`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.3.md) (`STH_gamestersOfTriskelion_event.3`)
- depth 1: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.4.md) (`STH_gamestersOfTriskelion_event.4`)
- depth 2: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.7.md) (`STH_gamestersOfTriskelion_event.7`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
