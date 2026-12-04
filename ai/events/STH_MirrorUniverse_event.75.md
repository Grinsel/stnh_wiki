# Necessary Measures

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.75`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.75](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.75)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Necessary Measures (text key `STH_MirrorUniverse_event.75.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_mirrorMirror6` ([image](https://www.stnewhorizons.org/pictures/mirrorMirror6.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

Commander \[terran_mirrorMirror_first_officer.GetName\] decides that it would be too dangerous to let Captain \[Root.GetLeaderName\] and the away team live. Pretending to lead them to the transporter room, they are instead brought to the nearest airlock where they are thrown into space.

With the assassination of the Captain and the away team, Commander \[terran_mirrorMirror_first_officer.GetName\] now assumes command of the \[Root.GetName\] and promises to ensure that the dangerous ideas of the parallel universe do not spread here and cause dissent.

## Options (1)

1. Long live the \[Root.Owner.GetName\]!

## Option 1 of 1: Long live the \[Root.Owner.GetName\]!

Button text key: `STH_MirrorUniverse_event.75.a`

### Effects

- ***Behind the scenes:***
  - **The fleet:**
    - **Kill leader:**
      - Show Notification: **no**
    - Set Leader: Terran MirrorMirror First Officer
    - **The leader:**
      - +500 Add Experience
      - Gain trait: **Parallel Survivor**
  - **The owner:**
    - Set country flag *"mirrorMirror_event_loyal"*
  - Trigger event [STH_MirrorUniverse_event.77](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.77.md) after 1 days

### Triggers events

- [Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.77.md) (`STH_MirrorUniverse_event.77`)

### Flags set

`mirrorMirror_event_loyal`

## Triggered By (1)

Events that fire this event:

- [Confrontation](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.70.md) (`STH_MirrorUniverse_event.70`) - via option 2 "Put an end to this charade!"

## Triggers (1)

Events this event fires:

- [Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.77.md) (`STH_MirrorUniverse_event.77`) - from option 1

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [\[terran_mirrorMirror_colony_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.68.md) (`STH_MirrorUniverse_event.68`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[terran_mirrorMirror_colony_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.68.md) (`STH_MirrorUniverse_event.68`)
- depth 1: [Transporter Accident](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.69.md) (`STH_MirrorUniverse_event.69`)
- depth 2: [Confrontation](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.70.md) (`STH_MirrorUniverse_event.70`)
- depth 3: [Necessary Measures](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.75.md) (`STH_MirrorUniverse_event.75`) <- **this event**

## Flags set by this event

`mirrorMirror_event_loyal`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
