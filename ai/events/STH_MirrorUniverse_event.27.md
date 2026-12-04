# Loyalist Defeat

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.27`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.27](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.27)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Loyalist Defeat (text key `STH_MirrorUniverse_event.27.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_renegade_mutiny` ([image](https://www.stnewhorizons.org/pictures/renegade_mutiny.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

\[defiant_leader.GetName\] and the small group of loyal crew aboard the Defiant stormed the Bridge and fought magnificently, ultimately defeating the mutineers, despite overwhelming odds. \[defiant_leader.GetName\] had \[mutiny_leader.GetName\] and their surviving followers swiftly executed for attempted mutiny.

Now the Defiant is resuming course for \[coalition_of_hope.Capital.GetName\], so that the Rebellion can be crushed once and for all...

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set

## Options (1)

1. The Rebellion will be crushed!

## Option 1 of 1: The Rebellion will be crushed!

Button text key: `STH_MirrorUniverse_event.27.a`

### Effects

- ***Behind the scenes:***
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"mutiny_leader"* is set
    - **Kill leader:**
      - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [Loyalist Mutiny](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.25.md) (`STH_MirrorUniverse_event.25`) - via option 1 "Storm the Bridge!"

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.51.md) (`STH_MirrorUniverse_event.51`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.51.md) (`STH_MirrorUniverse_event.51`)
- depth 1: [Restored Faith](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.17.md) (`STH_MirrorUniverse_event.17`)
- depth 2: [Disobeyed Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.19.md) (`STH_MirrorUniverse_event.19`)
- depth 3: [Loyalist Mutiny](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.25.md) (`STH_MirrorUniverse_event.25`)
- depth 4: [Loyalist Defeat](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.27.md) (`STH_MirrorUniverse_event.27`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
