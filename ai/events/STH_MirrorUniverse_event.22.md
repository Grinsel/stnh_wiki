# Renegade Defeat

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.22`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.22](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.22)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Renegade Defeat (text key `STH_MirrorUniverse_event.22.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_loyalist_mutiny` ([image](https://www.stnewhorizons.org/pictures/loyalist_mutiny.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

\[defiant_leader.GetName\] and the small group of loyal crew aboard the Defiant stormed the Bridge and fought magnificently, ultimately defeating the mutineers, despite overwhelming odds. \[defiant_leader.GetName\] had \[mutiny_leader.GetName\] and their surviving followers swiftly executed for attempted mutiny.

Now the Defiant is resuming course for Earth, so that the technology on the ship can hopefully be replicated to use against the Rebellion.

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set

## Options (1)

1. We need this technology!

## Option 1 of 1: We need this technology!

Button text key: `STH_MirrorUniverse_event.22.a`

### Effects

- ***Behind the scenes:***
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"mutiny_leader"* is set
    - **Kill leader:**
      - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [Renegade Mutiny](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.20.md) (`STH_MirrorUniverse_event.20`) - via option 1 "Storm the Bridge!"

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.51.md) (`STH_MirrorUniverse_event.51`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.51.md) (`STH_MirrorUniverse_event.51`)
- depth 1: [Restored Faith](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.17.md) (`STH_MirrorUniverse_event.17`)
- depth 2: [Dented Morale](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.18.md) (`STH_MirrorUniverse_event.18`)
- depth 3: [Renegade Mutiny](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.20.md) (`STH_MirrorUniverse_event.20`)
- depth 4: [Renegade Defeat](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.22.md) (`STH_MirrorUniverse_event.22`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
