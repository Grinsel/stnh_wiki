# The Gamesters of Triskelion

- **Type:** Event
- **ID:** `STH_gamestersOfTriskelion_event.19`
- **Listed in:** [Events > STH_gamestersOfTriskelion_event](https://www.stnewhorizons.org/ai/events/groups/sth-gamestersoftriskelion-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamestersOfTriskelion_event&selectedEvent=STH_gamestersOfTriskelion_event.19](https://www.stnewhorizons.org/events.html?namespace=STH_gamestersOfTriskelion_event&selectedEvent=STH_gamestersOfTriskelion_event.19)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gamestersOfTriskelion_event` (faction: generic, category: anomaly, 22 events)
- **Title:** The Gamesters of Triskelion (text key `STH_gamestersOfTriskelion_event.19.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_gamestersOfTriskelion4` ([image](https://www.stnewhorizons.org/pictures/gamestersOfTriskelion4.webp))
- **Source file:** `STH_anomaly_gamestersOfTriskelion.txt`

## Description

Captain \[triskelion_enslaved_leader.GetName\] begs an audience with the Master Thrall, who begrudgingly obliges.

'State your business' he says.

'There must be some way we can come to a... mutually beneficial arrangement here?' \[triskelion_enslaved_leader.GetName\] says, before listing a number of valuable trades \[triskelion_enslaved_leader.GetSheHe\] would be willing to make in return for the release of the crew. Galt appears unmoved, until a blinding light envelopes them both.

\[triskelion_enslaved_leader.GetName\] awakens once more, having been transported inside a large cavern. Dim lighting fills a great hall, where on plinths in the centre stand what appear to be three brains suspended in large jars. One brain starts to glow and a voice says:

'Speak now.'

## Options (3)

1. Let's make a deal!
2. Have you ever heard of 'Dabo'?
3. Have you ever heard of 'Chula'?

## Option 1 of 3: Let's make a deal!

Button text key: `STH_gamestersOfTriskelion_event.19.a`

### Shows if

The option is only shown if:

- **None of these:**
  - Species class is **Humanoid**
  - Species class is **Humanoid**

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_gamestersOfTriskelion_event.20](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.20.md) after 2 days

### Triggers events

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.20.md) (`STH_gamestersOfTriskelion_event.20`)

## Option 2 of 3: Have you ever heard of 'Dabo'?

Button text key: `STH_gamestersOfTriskelion_event.19.b`

### Shows if

The option is only shown if:

- Species class is **Humanoid**

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_gamestersOfTriskelion_event.21](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.21.md) after 2 days

### Triggers events

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.21.md) (`STH_gamestersOfTriskelion_event.21`)

## Option 3 of 3: Have you ever heard of 'Chula'?

Button text key: `STH_gamestersOfTriskelion_event.19.c`

### Shows if

The option is only shown if:

- Species class is **Humanoid**

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_gamestersOfTriskelion_event.22](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.22.md) after 2 days

### Triggers events

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.22.md) (`STH_gamestersOfTriskelion_event.22`)

## Triggered By (1)

Events that fire this event:

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.7.md) (`STH_gamestersOfTriskelion_event.7`) - via option 3 "We must be able to strike a bargain!"

## Triggers (3)

Events this event fires:

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.20.md) (`STH_gamestersOfTriskelion_event.20`) - from option 1
- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.21.md) (`STH_gamestersOfTriskelion_event.21`) - from option 2
- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.22.md) (`STH_gamestersOfTriskelion_event.22`) - from option 3

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.3.md) (`STH_gamestersOfTriskelion_event.3`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.3.md) (`STH_gamestersOfTriskelion_event.3`)
- depth 1: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.4.md) (`STH_gamestersOfTriskelion_event.4`)
- depth 2: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.7.md) (`STH_gamestersOfTriskelion_event.7`)
- depth 3: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.19.md) (`STH_gamestersOfTriskelion_event.19`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
