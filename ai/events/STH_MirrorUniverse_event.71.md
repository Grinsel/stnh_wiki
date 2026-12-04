# Attempted Mutiny

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.71`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.71](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.71)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Attempted Mutiny (text key `STH_MirrorUniverse_event.71.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_mirrorMirror4` ([image](https://www.stnewhorizons.org/pictures/mirrorMirror4.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

A senior engineer has attempted to assassinate Captain \[Root.GetLeaderName\], as their recent actions promoting peace is seen as a sign of weakness by the crew. However, the Captain and the away team are able to thwart the assassination attempt and neutralise the would-be assassin without killing them.

Against protocol, the Captain spares the mutineers life. Commander \[terran_mirrorMirror_first_officer.GetName\] now has sufficient grounds to warrant removing the Captain from command, as these are not the normal actions of a starship commander.

## Options (1)

1. Follow the Captain and the away team.

## Option 1 of 1: Follow the Captain and the away team.

Button text key: `STH_MirrorUniverse_event.71.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_MirrorUniverse_event.70](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.70.md) after 1 days

### Triggers events

- [Confrontation](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.70.md) (`STH_MirrorUniverse_event.70`)

## Triggered By (1)

Events that fire this event:

- [Transporter Accident](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.69.md) (`STH_MirrorUniverse_event.69`) - via option 2 "Ignore behaviour and assume nothing is wrong."

## Triggers (1)

Events this event fires:

- [Confrontation](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.70.md) (`STH_MirrorUniverse_event.70`) - from option 1

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [\[terran_mirrorMirror_colony_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.68.md) (`STH_MirrorUniverse_event.68`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[terran_mirrorMirror_colony_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.68.md) (`STH_MirrorUniverse_event.68`)
- depth 1: [Transporter Accident](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.69.md) (`STH_MirrorUniverse_event.69`)
- depth 2: [Attempted Mutiny](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.71.md) (`STH_MirrorUniverse_event.71`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
