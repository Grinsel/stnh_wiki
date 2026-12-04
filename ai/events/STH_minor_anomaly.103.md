# Alien Ruins

- **Type:** Event
- **ID:** `STH_minor_anomaly.103`
- **Listed in:** [Events > STH_minor_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-minor-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.103](https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.103)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_minor_anomaly` (faction: generic, category: anomaly, 43 events)
- **Title:** Alien Ruins (text key `STH_minor_anomaly.103.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_changelingObelisk` ([image](https://www.stnewhorizons.org/pictures/changelingObelisk.webp))
- **Source file:** `STH_anomaly_minor_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The survey of the ancient Founder ruins on \[From.GetName\] is complete. While no artefacts of note were discovered, the scans and minor records discovered will keep \[Root.Owner.GetName\] scientists busy for months.

## Description variant 2 of 3

The survey of the ancient ruins on \[From.GetName\] is complete, confirming that the site is indeed linked to the Dominion somehow. While no artefacts of note were discovered, the scans and minor records discovered will keep \[Root.Owner.GetName\] scientists busy for months.

## Description variant 3 of 3

The survey of the ancient ruins on \[From.GetName\] is complete. While no artefacts of note were discovered, the scans and minor records discovered will keep \[Root.Owner.GetName\] scientists busy for months.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_minor_anomaly.103.a`

### Effects

- **The leader:**
  - +50 Add Experience

## Triggered By (1)

Events that fire this event:

- [Alien Ruins](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.100.md) (`STH_minor_anomaly.100`) - via option 1 "Continue the survey."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Alien Ruins](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.100.md) (`STH_minor_anomaly.100`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Alien Ruins](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.100.md) (`STH_minor_anomaly.100`)
- depth 1: [Alien Ruins](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.101.md) (`STH_minor_anomaly.101`)
- depth 1: [Alien Ruins](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.102.md) (`STH_minor_anomaly.102`)
- depth 1: [Alien Ruins](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.103.md) (`STH_minor_anomaly.103`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
