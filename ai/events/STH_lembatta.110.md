# STH_lembatta.110

- **Type:** Event
- **ID:** `STH_lembatta.110`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.110](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.110)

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
  - Country flag *"lembatta_site_outer_buoy_complete"* is set
  - **Not:** Country flag *"lembatta_site_wreck_field_unlocked"* is set
  - **Not:** Country flag *"lembatta_site_wreck_field_complete"* is set
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Lembatta Wreck Field
    - Remember this as target *"lembatta_site_target"*
    - **Enable special project:**
      - Name: Survey the Talaris Wreck Field
      - Location: This
      - Owner: Root
    - **Enable special project:**
      - Name: Survey the Talaris Wreck Field
      - Location: This
      - Owner: Root
  - Set country flag *"lembatta_site_wreck_field_unlocked"*

## Triggered By (2)

Events that fire this event:

- [New Flight Corridor](https://www.stnewhorizons.org/ai/events/STH_lembatta.20.md) (`STH_lembatta.20`) - via its own effects (not a specific option)
- [The Beacon Speaks](https://www.stnewhorizons.org/ai/events/STH_lembatta.101.md) (`STH_lembatta.101`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [The Beacon Speaks](https://www.stnewhorizons.org/ai/events/STH_lembatta.101.md) (`STH_lembatta.101`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Beacon Speaks](https://www.stnewhorizons.org/ai/events/STH_lembatta.101.md) (`STH_lembatta.101`)
- depth 1: [`STH_lembatta.110`](https://www.stnewhorizons.org/ai/events/STH_lembatta.110.md) <- **this event**

## Flags set by this event

`lembatta_site_wreck_field_unlocked`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
