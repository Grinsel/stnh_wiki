# STH_lembatta.100

- **Type:** Event
- **ID:** `STH_lembatta.100`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.100](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_lembatta_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Country flag *"lembatta_site_outer_buoy_unlocked"* is set
  - **Not:** Country flag *"lembatta_site_outer_buoy_complete"* is set
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Lembatta Outer Buoy
    - Remember this as target *"lembatta_site_target"*
    - **Enable special project:**
      - Name: Investigate the Acheron Beacon
      - Location: This
      - Owner: Root
    - **Enable special project:**
      - Name: Investigate the Acheron Beacon
      - Location: This
      - Owner: Root
  - Set country flag *"lembatta_site_outer_buoy_unlocked"*

## Triggered By (1)

Events that fire this event:

- [The Acheron Signal](https://www.stnewhorizons.org/ai/events/STH_lembatta.1.md) (`STH_lembatta.1`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Expedition to the Lembatta Cluster](https://www.stnewhorizons.org/ai/events/STH_expedition_situations.50.md) (`STH_expedition_situations.50`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Expedition to the Lembatta Cluster](https://www.stnewhorizons.org/ai/events/STH_expedition_situations.50.md) (`STH_expedition_situations.50`)
- depth 1: [The Acheron Signal](https://www.stnewhorizons.org/ai/events/STH_lembatta.1.md) (`STH_lembatta.1`)
- depth 2: [`STH_lembatta.100`](https://www.stnewhorizons.org/ai/events/STH_lembatta.100.md) <- **this event**

## Flags set by this event

`lembatta_site_outer_buoy_unlocked`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
