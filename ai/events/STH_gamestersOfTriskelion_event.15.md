# The Gamesters of Triskelion

- **Type:** Event
- **ID:** `STH_gamestersOfTriskelion_event.15`
- **Listed in:** [Events > STH_gamestersOfTriskelion_event](https://www.stnewhorizons.org/ai/events/groups/sth-gamestersoftriskelion-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamestersOfTriskelion_event&selectedEvent=STH_gamestersOfTriskelion_event.15](https://www.stnewhorizons.org/events.html?namespace=STH_gamestersOfTriskelion_event&selectedEvent=STH_gamestersOfTriskelion_event.15)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gamestersOfTriskelion_event` (faction: generic, category: anomaly, 22 events)
- **Title:** The Gamesters of Triskelion (text key `STH_gamestersOfTriskelion_event.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_gamestersOfTriskelion4` ([image](https://www.stnewhorizons.org/pictures/gamestersOfTriskelion4.webp))
- **Source file:** `STH_anomaly_gamestersOfTriskelion.txt`

## Description

\[triskelion_enslaved_leader.GetName\] awakens once more, having been transported inside a large cavern. Dim lighting fills a great hall, where on plinths in the centre stand what appear to be three brains suspended in large jars. One brain starts to glow and a voice says:

'You show great promise. Tell us of your worth, so we may bid between ourselves for your thralldom.'

The Captain argues with the brains for several minutes, learning that they are the remains of the Triskelion civilisation - the Providers - having abandoned the need for their physical bodies.

It becomes apparent that the brains live now for little more than the opportunity to wager sums of money on contests between captured aliens.

Seeing this, Captain \[triskelion_enslaved_leader.GetName\] offers a proposal.

## Options (1)

1. Let us fight for our freedom!

## Option 1 of 1: Let us fight for our freedom!

Button text key: `STH_gamestersOfTriskelion_event.15.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **15:**
      - Trigger event [STH_gamestersOfTriskelion_event.16](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.16.md) after 2 days
    - **85:**
      - Trigger event [STH_gamestersOfTriskelion_event.17](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.17.md) after 2 days

### Triggers events

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.16.md) (`STH_gamestersOfTriskelion_event.16`)
- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.17.md) (`STH_gamestersOfTriskelion_event.17`)

## Triggered By (1)

Events that fire this event:

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.14.md) (`STH_gamestersOfTriskelion_event.14`) - via option 1 "Understood."

## Triggers (2)

Events this event fires:

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.16.md) (`STH_gamestersOfTriskelion_event.16`) - from option 1
- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.17.md) (`STH_gamestersOfTriskelion_event.17`) - from option 1

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.3.md) (`STH_gamestersOfTriskelion_event.3`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.3.md) (`STH_gamestersOfTriskelion_event.3`)
- depth 1: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.4.md) (`STH_gamestersOfTriskelion_event.4`)
- depth 2: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.7.md) (`STH_gamestersOfTriskelion_event.7`)
- depth 3: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.14.md) (`STH_gamestersOfTriskelion_event.14`)
- depth 4: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.15.md) (`STH_gamestersOfTriskelion_event.15`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
