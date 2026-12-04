# Strange New World

- **Type:** Event
- **ID:** `STH_strangeNewWorld_event.3`
- **Listed in:** [Events > STH_strangeNewWorld_event](https://www.stnewhorizons.org/ai/events/groups/sth-strangenewworld-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_strangeNewWorld_event&selectedEvent=STH_strangeNewWorld_event.3](https://www.stnewhorizons.org/events.html?namespace=STH_strangeNewWorld_event&selectedEvent=STH_strangeNewWorld_event.3)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_strangeNewWorld_event` (faction: generic, category: anomaly, 18 events)
- **Title:** Strange New World (text key `STH_strangeNewWorld_event.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_strangeNewWorld3` ([image](https://www.stnewhorizons.org/pictures/strangeNewWorld3.webp))
- **Source file:** `STH_anomaly_strangeNewWorld.txt`

## Description

Hours after Captain \[Root.GetLeaderName\] departed \[From.GetName\] for the \[Root.GetFleetName\] the remaining survey team has started to make progress. The world appears perfectly habitable, though tricorders have struggled to analyse a composition of a pollen common to the area.

The wind has started to pick up and the clouds have darkened; a storm appears imminent. The remaining team led by the Science officer decide to move their camp into a cave network in the rocks nearby. By the time the equipment is relocated, the rains and winds are raging outside. Communication with the ship is attempted, but some property of the rocks prevents a signal from reaching the \[Root.GetFleetName\].

The storm seems to last forever and the team starts to become increasingly agitated. The botanical specialist is seen talking to herself and when questioned she seems to panic, running further into the unexplored cave network.

## Options (2)

1. Search the caves immediately.
2. Wait until the storm dies down.

## Option 1 of 2: Search the caves immediately.

Button text key: `STH_strangeNewWorld_event.3.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_strangeNewWorld_event.6](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.6.md) after 2 days

### Triggers events

- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.6.md) (`STH_strangeNewWorld_event.6`)

## Option 2 of 2: Wait until the storm dies down.

Button text key: `STH_strangeNewWorld_event.3.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_strangeNewWorld_event.6](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.6.md) after 2 days
    - **50:**
      - Trigger event [STH_strangeNewWorld_event.7](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.7.md) after 2 days

### Triggers events

- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.6.md) (`STH_strangeNewWorld_event.6`)
- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.7.md) (`STH_strangeNewWorld_event.7`)

## Triggered By (1)

Events that fire this event:

- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.1.md) (`STH_strangeNewWorld_event.1`) - via option 2 "Captain \[Root.GetLeaderName\] will return to the ship."

## Triggers (2)

Events this event fires:

- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.6.md) (`STH_strangeNewWorld_event.6`) - from option 1, option 2
- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.7.md) (`STH_strangeNewWorld_event.7`) - from option 2

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.1.md) (`STH_strangeNewWorld_event.1`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.1.md) (`STH_strangeNewWorld_event.1`)
- depth 1: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.3.md) (`STH_strangeNewWorld_event.3`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
