# The Gamesters of Triskelion

- **Type:** Event
- **ID:** `STH_gamestersOfTriskelion_event.3`
- **Listed in:** [Events > STH_gamestersOfTriskelion_event](https://www.stnewhorizons.org/ai/events/groups/sth-gamestersoftriskelion-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamestersOfTriskelion_event&selectedEvent=STH_gamestersOfTriskelion_event.3](https://www.stnewhorizons.org/events.html?namespace=STH_gamestersOfTriskelion_event&selectedEvent=STH_gamestersOfTriskelion_event.3)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamestersOfTriskelion_event` (faction: generic, category: anomaly, 22 events)
- **Title:** The Gamesters of Triskelion (text key `STH_gamestersOfTriskelion_event.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_gamestersOfTriskelion1` ([image](https://www.stnewhorizons.org/pictures/gamestersOfTriskelion1.webp))
- **Source file:** `STH_anomaly_gamestersOfTriskelion.txt`

## Description

Beaming to the surface, Captain \[triskelion_enslaved_leader.GetName\] and the away team prepare temporary accommodations to support the survey mission. The prefabricated structures are completed within three hours and the team begins the process of mapping the deposits in the immediate area.

Several days pass and it has become increasingly difficult to confirm any of the mineral readings detected from orbit. The Captain orders the \[Root.GetFleetName\] to enter a lower orbit in order to boost the effectiveness of its sensors, but as the ship completes the maneuver a large energy spike is detected from the surface.

The \[Root.GetFleetName\] attempts to contact Captain \[triskelion_enslaved_leader.GetName\], but it appears the entire away team has vanished from \[From.From.GetName\].

The ship spends several days scanning the surface, but no clues are found to the explain what happened to the missing crew.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - Set fleet flag *"triskelion_fleet"*
  - **The leader:**
    - Remember this as target *"triskelion_enslaved_leader"*
  - Exile leader as: triskelion_enslaved_leader
- **FROM:**
  - Remember this as target *"triskelion_original_planet"*

## Options (1)

1. This is a disaster!

## Option 1 of 1: This is a disaster!

Button text key: `STH_gamestersOfTriskelion_event.3.a`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [STH_gamestersOfTriskelion_event.4](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.4.md)

### Triggers events

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.4.md) (`STH_gamestersOfTriskelion_event.4`)

## Triggers (1)

Events this event fires:

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.4.md) (`STH_gamestersOfTriskelion_event.4`) - from option 1

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.3.md) (`STH_gamestersOfTriskelion_event.3`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.3.md) (`STH_gamestersOfTriskelion_event.3`) <- **this event**
- depth 1: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.4.md) (`STH_gamestersOfTriskelion_event.4`)
- depth 2: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.5.md) (`STH_gamestersOfTriskelion_event.5`)
- depth 2: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.7.md) (`STH_gamestersOfTriskelion_event.7`)
- depth 3: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.6.md) (`STH_gamestersOfTriskelion_event.6`)
- depth 3: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.14.md) (`STH_gamestersOfTriskelion_event.14`)
- depth 3: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.19.md) (`STH_gamestersOfTriskelion_event.19`)
- depth 3: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.8.md) (`STH_gamestersOfTriskelion_event.8`)
- depth 4: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.15.md) (`STH_gamestersOfTriskelion_event.15`)
- depth 4: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.20.md) (`STH_gamestersOfTriskelion_event.20`)
- depth 4: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.21.md) (`STH_gamestersOfTriskelion_event.21`)
- depth 4: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.22.md) (`STH_gamestersOfTriskelion_event.22`)
- depth 4: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.9.md) (`STH_gamestersOfTriskelion_event.9`)
- depth 5: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.16.md) (`STH_gamestersOfTriskelion_event.16`)
- depth 5: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.17.md) (`STH_gamestersOfTriskelion_event.17`)
- depth 5: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.10.md) (`STH_gamestersOfTriskelion_event.10`)
- depth 5: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.11.md) (`STH_gamestersOfTriskelion_event.11`)
- depth 6: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.13.md) (`STH_gamestersOfTriskelion_event.13`)
- depth 6: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.18.md) (`STH_gamestersOfTriskelion_event.18`)
- depth 6: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.12.md) (`STH_gamestersOfTriskelion_event.12`)

## Flags set by this event

`triskelion_fleet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
