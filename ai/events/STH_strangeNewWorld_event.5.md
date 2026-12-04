# Strange New World

- **Type:** Event
- **ID:** `STH_strangeNewWorld_event.5`
- **Listed in:** [Events > STH_strangeNewWorld_event](https://www.stnewhorizons.org/ai/events/groups/sth-strangenewworld-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_strangeNewWorld_event&selectedEvent=STH_strangeNewWorld_event.5](https://www.stnewhorizons.org/events.html?namespace=STH_strangeNewWorld_event&selectedEvent=STH_strangeNewWorld_event.5)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_strangeNewWorld_event` (faction: generic, category: anomaly, 18 events)
- **Title:** Strange New World (text key `STH_strangeNewWorld_event.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_strangeNewWorld3` ([image](https://www.stnewhorizons.org/pictures/strangeNewWorld3.webp))
- **Source file:** `STH_anomaly_strangeNewWorld.txt`

## Description

It's several hours before the botanist is found, unconscious but alive near a rock pillar hanging from the roof of the cave. It appears she hit her head on the rock with force, not seeing it ahead of her.

Argument breaks out among the survey team, with many talking of whispers and shadows in the caves themselves.

Captain \[Root.GetLeaderName\] orders the team out of the caves to hail the \[Root.GetFleetName\] and arrange transport back to the ship.

## Options (1)

1. Leave the caves.

## Option 1 of 1: Leave the caves.

Button text key: `STH_strangeNewWorld_event.5.a`

### Effects

- **The owner:**
  - Medium Fixed Unity Reward: **yes**
- **The leader:**
  - +50 Add Experience
- ***Behind the scenes:***
  - Trigger event [STH_strangeNewWorld_event.8](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.8.md) after 2 days

### Triggers events

- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.8.md) (`STH_strangeNewWorld_event.8`)

## Triggered By (1)

Events that fire this event:

- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.2.md) (`STH_strangeNewWorld_event.2`) - via option 1 "Search the caves immediately.", option 2 "Wait until the storm dies down."

## Triggers (1)

Events this event fires:

- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.8.md) (`STH_strangeNewWorld_event.8`) - from option 1

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.1.md) (`STH_strangeNewWorld_event.1`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.1.md) (`STH_strangeNewWorld_event.1`)
- depth 1: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.2.md) (`STH_strangeNewWorld_event.2`)
- depth 2: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.5.md) (`STH_strangeNewWorld_event.5`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
