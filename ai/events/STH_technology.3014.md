# Thrusters Failure

- **Type:** Event
- **ID:** `STH_technology.3014`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.3014](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.3014)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Thrusters Failure (text key `STH_technology.3014.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_technology_events.txt`

## Description

Main Engineering reports a fluctuation within the energy grid, which almost caused the reactor to meltdown. The Chief Engineer managed to stabilize the grid, but not before a spike caused the sublight engines to malfunction and shut down.

-90% sublight speed while the engines undergo repairs for 6 months.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Apply modifier **"Disabled Engines"** for 180 days
- **The fleet:**
  - **Pick a random owned ship:**
    - **Where:**
      - Ship flag *"jump_ship"* is set
    - Apply modifier **"Disabled Engines"** for 180 days

## Options (1)

1. This is a disaster.

## Option 1 of 1: This is a disaster.

Button text key: `STH_technology.3010.a`

## Triggered By (1)

Events that fire this event:

- [`STH_technology.3001`](https://www.stnewhorizons.org/ai/events/STH_technology.3001.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [`STH_technology.3000`](https://www.stnewhorizons.org/ai/events/STH_technology.3000.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.3000`](https://www.stnewhorizons.org/ai/events/STH_technology.3000.md)
- depth 1: [`STH_technology.3001`](https://www.stnewhorizons.org/ai/events/STH_technology.3001.md)
- depth 2: [Navigation Failure](https://www.stnewhorizons.org/ai/events/STH_technology.3010.md) (`STH_technology.3010`)
- depth 2: [Hull Damage](https://www.stnewhorizons.org/ai/events/STH_technology.3011.md) (`STH_technology.3011`)
- depth 2: [Drive Failure](https://www.stnewhorizons.org/ai/events/STH_technology.3012.md) (`STH_technology.3012`)
- depth 2: [Systems Failure](https://www.stnewhorizons.org/ai/events/STH_technology.3013.md) (`STH_technology.3013`)
- depth 2: [Thrusters Failure](https://www.stnewhorizons.org/ai/events/STH_technology.3014.md) (`STH_technology.3014`) <- **this event**
- depth 2: [Ship Failure](https://www.stnewhorizons.org/ai/events/STH_technology.3015.md) (`STH_technology.3015`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
