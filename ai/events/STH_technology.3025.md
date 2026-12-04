# Warp Drive Overload

- **Type:** Event
- **ID:** `STH_technology.3025`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.3025](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.3025)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Warp Drive Overload (text key `STH_technology.3025.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_technology_events.txt`

## Description

Coming out of maximum warp too close to a celestial body required an emergency power boost to the impulse engines to avoid a collision. Our engineers predict it will take some time before they are fully repaired.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Apply modifier **"Disabled Engines"** for 180 days
- **The fleet:**
  - Remember this as target *"jump_fleet"*
  - **Every Owned Ship:**
    - **Where:**
      - Ship flag *"jump_ship"* is set
    - Apply modifier **"Disabled Engines"** for 180 days

## Options (1)

1. This is a disaster.

## Option 1 of 1: This is a disaster.

Button text key: `STH_technology.3010.a`

## Triggered By (1)

Events that fire this event:

- [`STH_technology.3021`](https://www.stnewhorizons.org/ai/events/STH_technology.3021.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_technology.3020`](https://www.stnewhorizons.org/ai/events/STH_technology.3020.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.3020`](https://www.stnewhorizons.org/ai/events/STH_technology.3020.md)
- depth 1: [`STH_technology.3021`](https://www.stnewhorizons.org/ai/events/STH_technology.3021.md)
- depth 2: [Warp Drive Overload - Hull Damage](https://www.stnewhorizons.org/ai/events/STH_technology.3022.md) (`STH_technology.3022`)
- depth 2: [Warp Drive Overload - Warp Drive](https://www.stnewhorizons.org/ai/events/STH_technology.3023.md) (`STH_technology.3023`)
- depth 2: [Warp Drive Overload - Major Power loss!](https://www.stnewhorizons.org/ai/events/STH_technology.3024.md) (`STH_technology.3024`)
- depth 2: [Warp Drive Overload](https://www.stnewhorizons.org/ai/events/STH_technology.3025.md) (`STH_technology.3025`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
