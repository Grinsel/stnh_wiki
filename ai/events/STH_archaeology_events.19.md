# Sink Hole

- **Type:** Event
- **ID:** `STH_archaeology_events.19`
- **Listed in:** [Events > STH_archaeology_events](https://www.stnewhorizons.org/ai/events/groups/sth-archaeology-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.19](https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.19)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_archaeology_events` (faction: generic, category: misc, 31 events)
- **Title:** Sink Hole (text key `STH_archaeology_events.19.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_orb_of_emissary_1` ([image](https://www.stnewhorizons.org/pictures/orb_of_emissary_1.webp))
- **Source file:** `STH_archaeology_events.txt`

## Description

Just as the expedition started to believe they were safe, the ground beneath them gives way, luckily \[Leader.GetName\] was able to avoid injury, but a number of the expedition party were not so lucky.

The company doctor recommend immediate evac for the injured, whilst \[Leader.GetName\] insists on continuing the journey.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. A dangerous mission.

## Option 1 of 1: A dangerous mission.

Button text key: `STH_archaeology_events.19.a`

### Effects

- **The owner:**
  - Moderate Crew Cost: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
