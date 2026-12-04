# Loyalist Mutiny

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.25`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.25](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.25)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Loyalist Mutiny (text key `STH_MirrorUniverse_event.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_loyalist_mutiny` ([image](https://www.stnewhorizons.org/pictures/loyalist_mutiny.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

A large number of the crew on the Defiant are unhappy with \[defiant_leader.GetName\]'s decision to disobey orders and take the Defiant to \[coalition_of_hope.Capital.GetName\] to engage the Rebellion fleet. Their leader, \[mutiny_leader.GetName\], has stormed the Bridge with a group of fellow mutineers and taken control of the ship.

\[defiant_leader.GetName\] will surely be killed by the mutineers unless control can be regained. A small group of loyal officers are ready to defend \[defiant_leader.GetName\] and follow orders. They could either try and retake the Bridge, although they are outnumbered by the mutineers that are on the Bridge. Or they could go to Engineering, where the mutineers only have a few people stationed there, and try to lock out computer control of the ship from there.

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set
- **For any owned ship where:**
  - Ship flag *"USS_Defiant"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new leader:**
  - Class: Scientist
  - Species: Owner Species
  - Name:
  - Skill:
- **The newly created leader:**
  - Set leader flag *"mutiny_leader"*
  - Remember this as target *"mutiny_leader"*

## Options (2)

1. Storm the Bridge!
2. Capture Engineering!

## Option 1 of 2: Storm the Bridge!

Button text key: `STH_MirrorUniverse_event.25.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - Trigger event [STH_MirrorUniverse_event.26](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.26.md)
    - **30:**
      - Trigger event [STH_MirrorUniverse_event.27](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.27.md)

### Triggers events

- [Loyalist Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.26.md) (`STH_MirrorUniverse_event.26`)
- [Loyalist Defeat](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.27.md) (`STH_MirrorUniverse_event.27`)

## Option 2 of 2: Capture Engineering!

Button text key: `STH_MirrorUniverse_event.25.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **30:**
      - Trigger event [STH_MirrorUniverse_event.28](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.28.md)
    - **70:**
      - Trigger event [STH_MirrorUniverse_event.29](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.29.md)

### Triggers events

- [Loyalist Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.28.md) (`STH_MirrorUniverse_event.28`)
- [Loyalist Defeat](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.29.md) (`STH_MirrorUniverse_event.29`)

## Triggered By (1)

Events that fire this event:

- [Disobeyed Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.19.md) (`STH_MirrorUniverse_event.19`) - via option 1 "The Rebellion will be crushed!"

## Triggers (4)

Events this event fires:

- [Loyalist Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.26.md) (`STH_MirrorUniverse_event.26`) - from option 1
- [Loyalist Defeat](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.27.md) (`STH_MirrorUniverse_event.27`) - from option 1
- [Loyalist Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.28.md) (`STH_MirrorUniverse_event.28`) - from option 2
- [Loyalist Defeat](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.29.md) (`STH_MirrorUniverse_event.29`) - from option 2

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.51.md) (`STH_MirrorUniverse_event.51`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.51.md) (`STH_MirrorUniverse_event.51`)
- depth 1: [Restored Faith](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.17.md) (`STH_MirrorUniverse_event.17`)
- depth 2: [Disobeyed Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.19.md) (`STH_MirrorUniverse_event.19`)
- depth 3: [Loyalist Mutiny](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.25.md) (`STH_MirrorUniverse_event.25`) <- **this event**

## Flags set by this event

`mutiny_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
