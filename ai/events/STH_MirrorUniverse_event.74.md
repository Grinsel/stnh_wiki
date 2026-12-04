# Another Transporter Accident

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.74`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.74](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.74)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Another Transporter Accident (text key `STH_MirrorUniverse_event.74.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_mirrorMirror6` ([image](https://www.stnewhorizons.org/pictures/mirrorMirror6.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

The Captain and the away team from the parallel universe are escorted by Commander \[terran_mirrorMirror_first_officer.GetName\] to the transporter room, where they attempt to repeat the process that brought them to this universe and sent their own Captain and away team to the other.

Before dematerialising, the Captain from the other universe tells the first officer from this universe that the \[Root.Owner.GetName\] is destined to fall apart and be conquered themselves if they do not embrace peaceful ways instead.

There is a problem with the transporter, and it shorts out during the transport cycle. Commander \[terran_mirrorMirror_first_officer.GetName\] tries to recover the signal, but it's now gone forever. It is likely that both versions of Captain \[Root.GetLeaderName\] and the away team members were lost during transport.

Although it is regretable that the Captain and away team from both universes have been lost, Commander \[terran_mirrorMirror_first_officer.GetName\] now begins to believe that the Captain from the other universe had a point, and that maybe their future lies down a more peaceful path...

## Options (1)

1. In every revolution there is one person...

## Option 1 of 1: In every revolution there is one person...

Button text key: `STH_MirrorUniverse_event.74.a`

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
    - Set country flag *"mirrorMirror_event_influenced"*
  - Trigger event [STH_MirrorUniverse_event.77](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.77.md) after 1 days

### Triggers events

- [Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.77.md) (`STH_MirrorUniverse_event.77`)

### Flags set

`mirrorMirror_event_influenced`

## Triggered By (1)

Events that fire this event:

- [Confrontation](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.70.md) (`STH_MirrorUniverse_event.70`) - via option 1 "Find out more about parallel universe..."

## Triggers (1)

Events this event fires:

- [Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.77.md) (`STH_MirrorUniverse_event.77`) - from option 1

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [\[terran_mirrorMirror_colony_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.68.md) (`STH_MirrorUniverse_event.68`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[terran_mirrorMirror_colony_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.68.md) (`STH_MirrorUniverse_event.68`)
- depth 1: [Transporter Accident](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.69.md) (`STH_MirrorUniverse_event.69`)
- depth 2: [Confrontation](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.70.md) (`STH_MirrorUniverse_event.70`)
- depth 3: [Another Transporter Accident](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.74.md) (`STH_MirrorUniverse_event.74`) <- **this event**

## Flags set by this event

`mirrorMirror_event_influenced`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
