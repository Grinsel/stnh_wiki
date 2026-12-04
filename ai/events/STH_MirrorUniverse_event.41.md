# Rebellion Crushed

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.41`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.41](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.41)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Rebellion Crushed (text key `STH_MirrorUniverse_event.41.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_defiant_destroy_vulcans` ([image](https://www.stnewhorizons.org/pictures/defiant_destroy_vulcans.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

\[Root.GetLeaderName\] led a ground assault against the Rebel Fortress on the surface of \[coalition_of_hope.Capital.GetName\], hoping to personally end the Rebellion by defeating their leaders in combat. However, whilst \[Root.GetLeaderName\] was an accomplished starship commander and fleet tactician, \[Root.GetLeaderName\] was not a ground soldier and the odds were stacked high.

\[Root.GetLeaderName\]'s ground forces managed to storm the Rebel base and made quick work of their soldiers. The Rebel leaders were surrounded and \[Root.GetLeaderName\] personally executed the lot of them, but not before making them order the rest of the Rebellion's forces to surrender.

With the Rebellion crushed, the \[terran_empire.GetName\] can look forward to a prosperous future...

## Options (1)

1. Victory is ours!

## Option 1 of 1: Victory is ours!

Button text key: `STH_MirrorUniverse_event.41.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_MirrorUniverse_event.42](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.42.md)

### Triggers events

- [High Aspirations](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.42.md) (`STH_MirrorUniverse_event.42`)

## Triggers (1)

Events this event fires:

- [High Aspirations](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.42.md) (`STH_MirrorUniverse_event.42`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Rebellion Crushed](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.41.md) (`STH_MirrorUniverse_event.41`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Rebellion Crushed](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.41.md) (`STH_MirrorUniverse_event.41`) <- **this event**
- depth 1: [High Aspirations](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.42.md) (`STH_MirrorUniverse_event.42`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
