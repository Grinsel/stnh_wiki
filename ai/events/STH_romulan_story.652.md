# Minefield

- **Type:** Event
- **ID:** `STH_romulan_story.652`
- **Listed in:** [Events > STH_romulan_story](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_story&selectedEvent=STH_romulan_story.652](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_story&selectedEvent=STH_romulan_story.652)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_romulan_story` (faction: romulan, category: story, 33 events)
- **Title:** Minefield (text key `STH_romulan_story.652.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulan_minefield` ([image](https://www.stnewhorizons.org/pictures/romulan_minefield.webp))
- **Source file:** `STH_romulan_story_events.txt`

## Description

Disaster has struck \[romulan_minefield_ship.GetName\] whilst investigating a signal the ship appears to have wandered into a minefield and struck a mine, which has detonated causing severe damage and another mine appears to have attached itself to the hull.

To make matters more concerning a mysterious ship has appeared on sensors.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this globally as target *"romulan_minefield_ship"*
- **The fleet:**
  - **The leader:**
    - Remember this as target *"minefield_leader"*
    - Set leader flag *"minefield_leader"*

## Options (1)

1. This is worrying.

## Option 1 of 1: This is worrying.

Button text key: `STH_romulan_story.652.a`

### Effects

- **The fleet:**
  - Set Event Locked: **yes**
- +0.75 Reduce Hp Percent
- Trigger event [STH_romulan_story.653](https://www.stnewhorizons.org/ai/events/STH_romulan_story.653.md)

### Triggers events

- [Minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.653.md) (`STH_romulan_story.653`)

## Triggered By (1)

Events that fire this event:

- [Mysterious signal detected](https://www.stnewhorizons.org/ai/events/STH_romulan_story.651.md) (`STH_romulan_story.651`) - via option 3 "Send a ship to investigate."

## Triggers (1)

Events this event fires:

- [Minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.653.md) (`STH_romulan_story.653`) - from option 1

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [External threats to the Empire](https://www.stnewhorizons.org/ai/events/STH_romulan_story.650.md) (`STH_romulan_story.650`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [External threats to the Empire](https://www.stnewhorizons.org/ai/events/STH_romulan_story.650.md) (`STH_romulan_story.650`)
- depth 1: [Mysterious signal detected](https://www.stnewhorizons.org/ai/events/STH_romulan_story.651.md) (`STH_romulan_story.651`)
- depth 2: [Minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.652.md) (`STH_romulan_story.652`) <- **this event**
- depth 3: [Minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.653.md) (`STH_romulan_story.653`)
- depth 4: [Enemy caught in minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.654.md) (`STH_romulan_story.654`)
- depth 4: [Enemy caught in minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.655.md) (`STH_romulan_story.655`)
- depth 4: [Minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.656.md) (`STH_romulan_story.656`)
- depth 5: [Mine diffused!](https://www.stnewhorizons.org/ai/events/STH_romulan_story.657.md) (`STH_romulan_story.657`)
- depth 5: [Mine explodes!](https://www.stnewhorizons.org/ai/events/STH_romulan_story.658.md) (`STH_romulan_story.658`)
- depth 5: [Mine explodes destroying the ship](https://www.stnewhorizons.org/ai/events/STH_romulan_story.659.md) (`STH_romulan_story.659`)

## Flags set by this event

`minefield_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
