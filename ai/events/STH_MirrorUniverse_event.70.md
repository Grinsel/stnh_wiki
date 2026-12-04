# Confrontation

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.70`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.70](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.70)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Confrontation (text key `STH_MirrorUniverse_event.70.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_mirrorMirror8` ([image](https://www.stnewhorizons.org/pictures/mirrorMirror8.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

After having Captain \[Root.GetLeaderName\] followed, Commander \[terran_mirrorMirror_first_officer.GetName\] learns that the Captain and the away team are not from this universe and are imposters from a parallel dimension. They are secretly trying to get back to where they came from, but Commander \[terran_mirrorMirror_first_officer.GetName\] believes they may attempt to come back afterwards with reinforcements to impose their twisted ideology on the people of the \[Root.Owner.GetName\].

After ambushing the Captain and the away team, Commander \[terran_mirrorMirror_first_officer.GetName\] sustains a serious injury. However, Captain \[Root.GetLeaderName\] refuses to let Commander \[terran_mirrorMirror_first_officer.GetName\] die and attempts to revive them at the expense of missing the opportunity to get back to their own universe.

When Commander \[terran_mirrorMirror_first_officer.GetName\] regains consciousness, he presses the Captain and the away team for further details of their universe, and why they would sacrifice their attempt to get home for the life of someone who was going to stop them by any means necessary...

## Options (2)

1. Find out more about parallel universe...
2. Put an end to this charade!

## Option 1 of 2: Find out more about parallel universe...

Button text key: `STH_MirrorUniverse_event.70.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_MirrorUniverse_event.73](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.73.md) after 1 days
    - **50:**
      - Trigger event [STH_MirrorUniverse_event.74](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.74.md) after 1 days

### Triggers events

- [Transporter Success](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.73.md) (`STH_MirrorUniverse_event.73`)
- [Another Transporter Accident](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.74.md) (`STH_MirrorUniverse_event.74`)

## Option 2 of 2: Put an end to this charade!

Button text key: `STH_MirrorUniverse_event.70.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_MirrorUniverse_event.75](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.75.md) after 1 days
    - **50:**
      - Trigger event [STH_MirrorUniverse_event.76](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.76.md) after 1 days

### Triggers events

- [Necessary Measures](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.75.md) (`STH_MirrorUniverse_event.75`)
- [Escaped!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.76.md) (`STH_MirrorUniverse_event.76`)

## Triggered By (3)

Events that fire this event:

- [Transporter Accident](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.69.md) (`STH_MirrorUniverse_event.69`) - via option 1 "Have the Captain followed."
- [Attempted Mutiny](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.71.md) (`STH_MirrorUniverse_event.71`) - via option 1 "Follow the Captain and the away team."
- [Disobeying Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.72.md) (`STH_MirrorUniverse_event.72`) - via option 1 "Follow the Captain and the away team."

## Triggers (4)

Events this event fires:

- [Transporter Success](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.73.md) (`STH_MirrorUniverse_event.73`) - from option 1
- [Another Transporter Accident](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.74.md) (`STH_MirrorUniverse_event.74`) - from option 1
- [Necessary Measures](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.75.md) (`STH_MirrorUniverse_event.75`) - from option 2
- [Escaped!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.76.md) (`STH_MirrorUniverse_event.76`) - from option 2

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [\[terran_mirrorMirror_colony_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.68.md) (`STH_MirrorUniverse_event.68`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[terran_mirrorMirror_colony_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.68.md) (`STH_MirrorUniverse_event.68`)
- depth 1: [Transporter Accident](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.69.md) (`STH_MirrorUniverse_event.69`)
- depth 2: [Confrontation](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.70.md) (`STH_MirrorUniverse_event.70`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
