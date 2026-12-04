# Strange New World

- **Type:** Event
- **ID:** `STH_strangeNewWorld_event.1`
- **Listed in:** [Events > STH_strangeNewWorld_event](https://www.stnewhorizons.org/ai/events/groups/sth-strangenewworld-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_strangeNewWorld_event&selectedEvent=STH_strangeNewWorld_event.1](https://www.stnewhorizons.org/events.html?namespace=STH_strangeNewWorld_event&selectedEvent=STH_strangeNewWorld_event.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_strangeNewWorld_event` (faction: generic, category: anomaly, 18 events)
- **Title:** Strange New World (text key `STH_strangeNewWorld_event.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_strangeNewWorld1` ([image](https://www.stnewhorizons.org/pictures/strangeNewWorld1.webp))
- **Source file:** `STH_anomaly_strangeNewWorld.txt`

## Description

The \[Root.GetFleetName\]'s shuttle launches and soon enters the atmosphere of \[From.GetName\], Captain \[Root.GetLeaderName\] leading the expedition alongside the ship's science officer.

The descent over vast stretches of grassland serves to confirm readings from orbit, that \[From.GetName\] is a verdant M class world ripe for colonisation.

Touching down near the intersection of forest, field and a range of rock outcroppings, the team under Captain \[Root.GetLeaderName\] begin to survey the area.

Several hours pass before the \[Root.GetFleetName\] hails the Captain advising of a minor technical fault that has been discovered in the sensor array, and requesting the return of the Science officer to supervise the repairs.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Psychotropic Pollen"**

## Options (2)

1. The Science officer will return to the ship.
2. Captain \[Root.GetLeaderName\] will return to the ship.

## Option 1 of 2: The Science officer will return to the ship.

Button text key: `STH_strangeNewWorld_event.1.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_strangeNewWorld_event.2](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.2.md) after 2 days

### Triggers events

- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.2.md) (`STH_strangeNewWorld_event.2`)

## Option 2 of 2: Captain \[Root.GetLeaderName\] will return to the ship.

Button text key: `STH_strangeNewWorld_event.1.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_strangeNewWorld_event.3](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.3.md) after 2 days

### Triggers events

- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.3.md) (`STH_strangeNewWorld_event.3`)

## Triggers (2)

Events this event fires:

- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.2.md) (`STH_strangeNewWorld_event.2`) - from option 1
- [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.3.md) (`STH_strangeNewWorld_event.3`) - from option 2

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.1.md) (`STH_strangeNewWorld_event.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.1.md) (`STH_strangeNewWorld_event.1`) <- **this event**
- depth 1: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.2.md) (`STH_strangeNewWorld_event.2`)
- depth 1: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.3.md) (`STH_strangeNewWorld_event.3`)
- depth 2: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.4.md) (`STH_strangeNewWorld_event.4`)
- depth 2: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.5.md) (`STH_strangeNewWorld_event.5`)
- depth 2: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.6.md) (`STH_strangeNewWorld_event.6`)
- depth 2: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.7.md) (`STH_strangeNewWorld_event.7`)
- depth 3: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.8.md) (`STH_strangeNewWorld_event.8`)
- depth 3: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.9.md) (`STH_strangeNewWorld_event.9`)
- depth 4: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.10.md) (`STH_strangeNewWorld_event.10`)
- depth 4: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.11.md) (`STH_strangeNewWorld_event.11`)
- depth 4: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.12.md) (`STH_strangeNewWorld_event.12`)
- depth 4: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.13.md) (`STH_strangeNewWorld_event.13`)
- depth 4: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.14.md) (`STH_strangeNewWorld_event.14`)
- depth 4: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.15.md) (`STH_strangeNewWorld_event.15`)
- depth 4: [Strange New World](https://www.stnewhorizons.org/ai/events/STH_strangeNewWorld_event.16.md) (`STH_strangeNewWorld_event.16`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
