# Alien Defeat

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.32`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.32](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.32)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Alien Defeat (text key `STH_MirrorUniverse_event.32.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_loyalist_mutiny` ([image](https://www.stnewhorizons.org/pictures/loyalist_mutiny.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

\[defiant_leader.GetName\] led a team to retake the Defiant by storming the Bridge. But somehow, despite the overwhelming numbers, they were victorious, and control of the ship was once again returned to the \[terran_empire.GetName\].

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set

## Options (1)

1. Onward to victory!

## Option 1 of 1: Onward to victory!

Button text key: `STH_MirrorUniverse_event.32.a`

## Triggered By (1)

Events that fire this event:

- [Alien Hijack](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.30.md) (`STH_MirrorUniverse_event.30`) - via option 1 "Storm the Bridge!"

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.51.md) (`STH_MirrorUniverse_event.51`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.51.md) (`STH_MirrorUniverse_event.51`)
- depth 1: [Restored Faith](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.17.md) (`STH_MirrorUniverse_event.17`)
- depth 2: [Dented Morale](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.18.md) (`STH_MirrorUniverse_event.18`)
- depth 3: [Alien Hijack](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.30.md) (`STH_MirrorUniverse_event.30`)
- depth 4: [Alien Defeat](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.32.md) (`STH_MirrorUniverse_event.32`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
