# Last Hope

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.6`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.6](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Last Hope (text key `STH_MirrorUniverse_event.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:tholianScoutPos`
- **Picture:** `sth_GFX_evt_defiant_in_base` ([image](https://www.stnewhorizons.org/pictures/defiant_in_base.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

The location of base where the ship is being studied was not in the intelligence report, but it may be possible to locate it if a \[tholian_assembly.GetSpeciesName\] ship could be captured and its crew made to provide the coordinates of the base.

Long-range scans have picked up a \[tholian_assembly.GetSpeciesName\] scout ship nearby; if this ship can be captured and its crew made to talk, then the location of the base will be known.

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set
- **Not:** Country flag *"united_federation_of_planets"* is set

## Options (1)

1. We have ways of making them talk...

## Option 1 of 1: We have ways of making them talk...

Button text key: `STH_MirrorUniverse_event.6.a`

## Triggered By (1)

Events that fire this event:

- [Last Hope](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.5.md) (`STH_MirrorUniverse_event.5`) - via option 1 "Send a fleet at once!"

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`)
- depth 1: [New Intelligence](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.35.md) (`STH_MirrorUniverse_event.35`)
- depth 2: [Last Hope](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.5.md) (`STH_MirrorUniverse_event.5`)
- depth 3: [Last Hope](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.6.md) (`STH_MirrorUniverse_event.6`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
