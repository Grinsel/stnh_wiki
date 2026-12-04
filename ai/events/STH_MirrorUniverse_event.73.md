# Transporter Success

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.73`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.73](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.73)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Transporter Success (text key `STH_MirrorUniverse_event.73.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_mirrorMirror5` ([image](https://www.stnewhorizons.org/pictures/mirrorMirror5.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

The Captain and the away team from the parallel universe are escorted by Commander \[terran_mirrorMirror_first_officer.GetName\] to the transporter room, where they attempt to repeat the process that brought them to this universe and sent their own Captain and away team to the other.

Before dematerialising, the Captain from the other universe tells the first officer from this universe that the \[Root.Owner.GetName\] is destined to fall apart and be conquered themselves if they do not embrace peaceful ways.

Captain \[Root.GetLeaderName\] and the away team from this universe materialize on the transporter pad, looking very relieved to be back.

They return with stories of a peaceful version of the \[Root.GetName\], where they did not fit in and were quickly apprehended and incarcerated.

Despite the experience, Commander \[terran_mirrorMirror_first_officer.GetName\] now begins to believe that the Captain from the other universe had a point, and that maybe their future lies down a more peaceful path...

## Options (1)

1. In every revolution there is one person...

## Option 1 of 1: In every revolution there is one person...

Button text key: `STH_MirrorUniverse_event.73.a`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"mirrorMirror_event_influenced"*
  - Trigger event [STH_MirrorUniverse_event.78](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.78.md) after 1 days
- **The fleet:**
  - **The leader:**
    - +1000 Add Experience
    - Gain trait: **Parallel Survivor**

### Triggers events

- [Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.78.md) (`STH_MirrorUniverse_event.78`)

### Flags set

`mirrorMirror_event_influenced`

## Triggered By (1)

Events that fire this event:

- [Confrontation](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.70.md) (`STH_MirrorUniverse_event.70`) - via option 1 "Find out more about parallel universe..."

## Triggers (1)

Events this event fires:

- [Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.78.md) (`STH_MirrorUniverse_event.78`) - from option 1

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [\[terran_mirrorMirror_colony_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.68.md) (`STH_MirrorUniverse_event.68`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[terran_mirrorMirror_colony_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.68.md) (`STH_MirrorUniverse_event.68`)
- depth 1: [Transporter Accident](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.69.md) (`STH_MirrorUniverse_event.69`)
- depth 2: [Confrontation](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.70.md) (`STH_MirrorUniverse_event.70`)
- depth 3: [Transporter Success](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.73.md) (`STH_MirrorUniverse_event.73`) <- **this event**

## Flags set by this event

`mirrorMirror_event_influenced`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
