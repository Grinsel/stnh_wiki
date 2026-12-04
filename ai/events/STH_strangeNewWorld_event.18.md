# Strange New World

- **Type:** Event
- **ID:** `STH_strangeNewWorld_event.18`
- **Listed in:** [Events > STH_strangeNewWorld_event](https://www.stnewhorizons.org/ai/events/groups/sth-strangenewworld-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_strangeNewWorld_event&selectedEvent=STH_strangeNewWorld_event.18](https://www.stnewhorizons.org/events.html?namespace=STH_strangeNewWorld_event&selectedEvent=STH_strangeNewWorld_event.18)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_strangeNewWorld_event` (faction: generic, category: anomaly, 18 events)
- **Title:** Strange New World (text key `STH_strangeNewWorld_event.18.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_strangeNewWorld2` ([image](https://www.stnewhorizons.org/pictures/strangeNewWorld2.webp))
- **Source file:** `STH_anomaly_strangeNewWorld.txt`

## Description

The \[Root.GetFleetName\]'s shuttle launches and soon enters the atmosphere of \[From.GetName\], Captain \[Root.GetLeaderName\] leading the expedition alongside the ship's science officer.

The descent over vast stretches of grassland seems routine enough at first, however turbulence soon builds to extreme levels.

It's quickly apparent that something is very wrong with the shuttle, and an explosion in the port Engine nacelle sends the vessel spinning uncontrollably. An emergency transport is attempted, but before the cycle can initiate the shuttle crashes into the side of a mountain, killing all onboard.

Subsequent investigations by the remaining crew of the \[Root.GetFleetName\] establish the shuttle crash to be the result of faulty maintenance and the individuals responsible are disciplined.

## Options (1)

1. This is a disaster!

## Option 1 of 1: This is a disaster!

Button text key: `STH_strangeNewWorld_event.18.a`

### Effects

- **The owner:**
  - Small Fixed Unity Cost: **yes**
- **Kill leader:**
  - Class: Scientist
  - Show Notification: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
