# STH_MirrorUniverse_event.83

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.83`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.83](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.83)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_MirrorUniverse_events.txt`

## Trigger Conditions

The event can only fire if:

- Sth Mirror Maps: **yes**
- Country flag *"mirrorMirror_event_finished"* is set
- Country flag *"mirrorMirror_event_loyal"* is set
- Country flag *"terran_empire"* is set
- **None of these:**
  - Country flag *"terran_first_civilwar_prebegun"* is set
  - Country flag *"terran_first_civilwar_occured"* is set
  - Country flag *"recent_civil_war"* is set
  - Country flag *"sth_STH_MirrorUniverse_event.83"* is set
- **For any owned planet where:**
  - Is not the capital

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_STH_MirrorUniverse_event.83"* (30 days)
- Trigger event [STH_MirrorUniverse_event.84](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.84.md)
- Set country flag *"terran_first_civilwar_prebegun"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggered By (1)

Events that fire this event:

- [`STH_MirrorUniverse_event.91`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.91.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Civil War!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.84.md) (`STH_MirrorUniverse_event.84`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_MirrorUniverse_event.90`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.90.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_MirrorUniverse_event.90`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.90.md)
- depth 1: [`STH_MirrorUniverse_event.91`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.91.md)
- depth 2: [`STH_MirrorUniverse_event.83`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.83.md) <- **this event**
- depth 3: [Civil War!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.84.md) (`STH_MirrorUniverse_event.84`)

## Flags set by this event

`sth_STH_MirrorUniverse_event.83`, `terran_first_civilwar_prebegun`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
