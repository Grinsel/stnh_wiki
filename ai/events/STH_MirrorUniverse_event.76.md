# Escaped!

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.76`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.76](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.76)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Escaped! (text key `STH_MirrorUniverse_event.76.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_mirrorMirror5` ([image](https://www.stnewhorizons.org/pictures/mirrorMirror5.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

Commander \[terran_mirrorMirror_first_officer.GetName\] decides that it would be too dangerous to let Captain \[Root.GetLeaderName\] and the away team live. Pretending to lead them to the transporter room, they are instead brought to the nearest airlock.

However, the Captain and the away team manage to escape this trap, make it to the transporter room and return to their universe. This universe's Captain \[Root.GetLeaderName\] and the away team appear in their place.

They arrive with stories of a peaceful version of the \[Root.GetName\], where they did not fit in and were quickly apprehended and incarcerated. Both Captain \[Root.GetLeaderName\] and Commander \[terran_mirrorMirror_first_officer.GetName\] of the \[Root.GetName\] believe that the ideas of the other universe are dangerous and should not be allowed to take hold here.

## Options (1)

1. Long live the \[Root.Owner.GetName\]!

## Option 1 of 1: Long live the \[Root.Owner.GetName\]!

Button text key: `STH_MirrorUniverse_event.76.a`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"mirrorMirror_event_loyal"*
  - Trigger event [STH_MirrorUniverse_event.78](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.78.md) after 1 days
- **The fleet:**
  - **The leader:**
    - +1000 Add Experience
    - Gain trait: **Parallel Survivor**

### Triggers events

- [Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.78.md) (`STH_MirrorUniverse_event.78`)

### Flags set

`mirrorMirror_event_loyal`

## Triggered By (1)

Events that fire this event:

- [Confrontation](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.70.md) (`STH_MirrorUniverse_event.70`) - via option 2 "Put an end to this charade!"

## Triggers (1)

Events this event fires:

- [Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.78.md) (`STH_MirrorUniverse_event.78`) - from option 1

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [\[terran_mirrorMirror_colony_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.68.md) (`STH_MirrorUniverse_event.68`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[terran_mirrorMirror_colony_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.68.md) (`STH_MirrorUniverse_event.68`)
- depth 1: [Transporter Accident](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.69.md) (`STH_MirrorUniverse_event.69`)
- depth 2: [Confrontation](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.70.md) (`STH_MirrorUniverse_event.70`)
- depth 3: [Escaped!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.76.md) (`STH_MirrorUniverse_event.76`) <- **this event**

## Flags set by this event

`mirrorMirror_event_loyal`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
