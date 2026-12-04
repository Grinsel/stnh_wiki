# The Silent Enemy

- **Type:** Event
- **ID:** `STH_theSilentEnemy_event.10`
- **Listed in:** [Events > STH_theSilentEnemy_event](https://www.stnewhorizons.org/ai/events/groups/sth-thesilentenemy-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theSilentEnemy_event&selectedEvent=STH_theSilentEnemy_event.10](https://www.stnewhorizons.org/events.html?namespace=STH_theSilentEnemy_event&selectedEvent=STH_theSilentEnemy_event.10)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theSilentEnemy_event` (faction: generic, category: anomaly, 17 events)
- **Title:** The Silent Enemy (text key `STH_theSilentEnemy_event.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_theSilentEnemy2` ([image](https://www.stnewhorizons.org/pictures/theSilentEnemy2.webp))
- **Source file:** `STH_anomaly_theSilentEnemy.txt`

## Description

The \[Root.GetFleetName\]'s communication officer repeats an all frequencies hail to the alien vessel. The bridge crew awaits response in tense silence, with only the hum of the ship's engines in the background.

An alert chimes. Transporter beams from the alien vessel have been detected throughout the ship and weapons fire warnings have triggered across a number of decks. At the same time the enemy vessel has warped away, the boarding action apparently a distraction.

## Options (1)

1. Security teams, repel the boarders!

## Option 1 of 1: Security teams, repel the boarders!

Button text key: `STH_theSilentEnemy_event.10.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_theSilentEnemy_event.13](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.13.md) after 2 days
    - **25:**
      - Trigger event [STH_theSilentEnemy_event.14](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.14.md) after 2 days
    - **25:**
      - Trigger event [STH_theSilentEnemy_event.15](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.15.md) after 2 days

### Triggers events

- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.13.md) (`STH_theSilentEnemy_event.13`)
- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.14.md) (`STH_theSilentEnemy_event.14`)
- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.15.md) (`STH_theSilentEnemy_event.15`)

## Triggered By (3)

Events that fire this event:

- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.3.md) (`STH_theSilentEnemy_event.3`) - via option 1 "Hail them."
- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.4.md) (`STH_theSilentEnemy_event.4`) - via option 1 "Hail them."
- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.7.md) (`STH_theSilentEnemy_event.7`) - via option 1 "Hail them."

## Triggers (3)

Events this event fires:

- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.13.md) (`STH_theSilentEnemy_event.13`) - from option 1
- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.14.md) (`STH_theSilentEnemy_event.14`) - from option 1
- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.15.md) (`STH_theSilentEnemy_event.15`) - from option 1

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.1.md) (`STH_theSilentEnemy_event.1`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.1.md) (`STH_theSilentEnemy_event.1`)
- depth 1: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.3.md) (`STH_theSilentEnemy_event.3`)
- depth 2: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.10.md) (`STH_theSilentEnemy_event.10`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
