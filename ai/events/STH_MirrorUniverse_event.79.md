# No Revolution

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.79`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.79](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.79)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** No Revolution (text key `STH_MirrorUniverse_event.79.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_empire_fleet` ([image](https://www.stnewhorizons.org/pictures/empire_fleet.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

Commander \[terran_mirrorMirror_first_officer.GetName\] attempted to round up crew members that would be receptive to a new way of doing things. However, Captain \[Root.GetLeaderName\]'s spies quickly learnt of this and alerted the Captain to the mutiny being planned.

Captain \[Root.GetLeaderName\] had Commander \[terran_mirrorMirror_first_officer.GetName\] and the mutineers rounded up and executed for treason. This was done publicly and brutally, so as to send a message to anyone else who thought of rebelling against the status quo of the \[Root.Owner.GetName\]. With the revolution crushed before to could even begin, the crew of the \[Root.GetName\] continued with preparations to attack the \[terran_mirrorMirror_colony_species.GetName\]...

## Options (1)

1. Long live the \[Root.Owner.GetName\]!

## Option 1 of 1: Long live the \[Root.Owner.GetName\]!

Button text key: `STH_MirrorUniverse_event.79.a`

### Effects

- **The owner:**
  - **Enable special project:**
    - Name: Bombard Planet Surface
    - Location: Event Target:Terran MirrorMirror Colony Planet

## Triggered By (1)

Events that fire this event:

- [Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.78.md) (`STH_MirrorUniverse_event.78`) - via option 2 "Negotiate surrender terms"

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [\[terran_mirrorMirror_colony_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.68.md) (`STH_MirrorUniverse_event.68`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[terran_mirrorMirror_colony_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.68.md) (`STH_MirrorUniverse_event.68`)
- depth 1: [Transporter Accident](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.69.md) (`STH_MirrorUniverse_event.69`)
- depth 2: [Confrontation](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.70.md) (`STH_MirrorUniverse_event.70`)
- depth 3: [Transporter Success](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.73.md) (`STH_MirrorUniverse_event.73`)
- depth 4: [Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.78.md) (`STH_MirrorUniverse_event.78`)
- depth 5: [No Revolution](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.79.md) (`STH_MirrorUniverse_event.79`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
