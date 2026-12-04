# Strange New World

- **Type:** Event
- **ID:** `STH_strangeNewWorld_event.2`
- **Listed in:** [Events > STH_strangeNewWorld_event](https://www.stnewhorizons.org/ai/events/groups/sth-strangenewworld-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_strangeNewWorld_event&selectedEvent=STH_strangeNewWorld_event.2](https://www.stnewhorizons.org/events.html?namespace=STH_strangeNewWorld_event&selectedEvent=STH_strangeNewWorld_event.2)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_strangeNewWorld_event` (faction: generic, category: anomaly, 18 events)
- **Title:** Strange New World (text key `STH_strangeNewWorld_event.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_strangeNewWorld3` ([image](https://www.stnewhorizons.org/pictures/strangeNewWorld3.webp))
- **Source file:** `STH_anomaly_strangeNewWorld.txt`

## Description

Hours after the Science officer departed \[From.GetName\] for the \[Root.GetFleetName\] the remaining survey team has started to make progress. The world appears perfectly habitable, though tricorders have struggled to analyse a composition of a pollen common to the area.

The wind has started to pick up and the clouds have darkened; a storm appears imminent. Captain \[Root.GetLeaderName\] orders the team to move the camp equipment into a cave network in the rocks nearby. By the time the equipment is relocated, the rains and winds are raging outside. Communication with the ship is attempted, but some property of the rocks prevents a signal from reaching the \[Root.GetFleetName\].

The storm seems to last forever and the team starts to become increasingly agitated. The botanical specialist is seen talking to herself and when questioned she seems to panic, running further into the unexplored cave network.

## Options (2)

1. Search the caves immediately.
2. Wait until the storm dies down.

## Option 1 of 2: Search the caves immediately.

Button text key: `STH_strangeNewWorld_event.2.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **25:**
      - Trigger event [STH_strangeNewWorld_event.4](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.4.md) after 2 days
    - **75:**
      - Trigger event [STH_strangeNewWorld_event.5](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.5.md) after 2 days

### Triggers events

- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.4.md) (`STH_strangeNewWorld_event.4`)
- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.5.md) (`STH_strangeNewWorld_event.5`)

## Option 2 of 2: Wait until the storm dies down.

Button text key: `STH_strangeNewWorld_event.2.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_strangeNewWorld_event.5](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.5.md) after 2 days

### Triggers events

- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.5.md) (`STH_strangeNewWorld_event.5`)

## Triggered By (1)

Events that fire this event:

- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.1.md) (`STH_strangeNewWorld_event.1`) - via option 1 "The Science officer will return to the ship."

## Triggers (2)

Events this event fires:

- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.4.md) (`STH_strangeNewWorld_event.4`) - from option 1
- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.5.md) (`STH_strangeNewWorld_event.5`) - from option 1, option 2

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.1.md) (`STH_strangeNewWorld_event.1`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.1.md) (`STH_strangeNewWorld_event.1`)
- depth 1: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.2.md) (`STH_strangeNewWorld_event.2`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
