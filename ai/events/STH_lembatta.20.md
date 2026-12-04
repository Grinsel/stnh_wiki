# New Flight Corridor

- **Type:** Event
- **ID:** `STH_lembatta.20`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.20](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.20)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** New Flight Corridor (text key `STH_lembatta.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `sth_GFX_evt_lembatta_cluster` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Charting efforts have finally carved a stable route toward the interior of the cluster. With the Acheron Beacon now deciphered, our expedition can push onward toward a drifting debris field marked in the recovered telemetry. The next stage of the investigation is ready.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"lembatta_site_outer_buoy_complete"* is set

## Description variant 2 of 2

Charting efforts have carved a stable route toward the interior of the cluster, but without a full analysis of the Acheron Beacon we cannot yet safely act on the deeper contacts now flickering at the edge of our sensor range. The expedition must finish its work at the beacon first.

**Condition** (this text is used if):

- **The owner:**
  - **Not:** Country flag *"lembatta_site_outer_buoy_complete"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"lembatta_stage_2_reached"*
  - **If the following is true:**
    - Country flag *"lembatta_site_outer_buoy_complete"* is set
  - **Then do:**
    - Trigger event [STH_lembatta.110](https://www.stnewhorizons.org/ai/events/STH_lembatta.110.md)

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggers (1)

Events this event fires:

- [`STH_lembatta.110`](https://www.stnewhorizons.org/ai/events/STH_lembatta.110.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [The Beacon Speaks](https://www.stnewhorizons.org/ai/events/STH_lembatta.101.md) (`STH_lembatta.101`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Beacon Speaks](https://www.stnewhorizons.org/ai/events/STH_lembatta.101.md) (`STH_lembatta.101`)
- depth 1: [`STH_lembatta.110`](https://www.stnewhorizons.org/ai/events/STH_lembatta.110.md)
- depth 2: [New Flight Corridor](https://www.stnewhorizons.org/ai/events/STH_lembatta.20.md) (`STH_lembatta.20`) <- **this event**

## Flags set by this event

`lembatta_stage_2_reached`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
