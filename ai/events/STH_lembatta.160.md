# Lembatta Expedition Log

- **Type:** Event
- **ID:** `STH_lembatta.160`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.160](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.160)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** Lembatta Expedition Log (text key `STH_lembatta.160.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_lembatta_cluster` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description

This ledger records optional work uncovered by the expedition. These projects are not required to reach the Citadel Node, but each turns a recovered site into a lasting part of Lembatta's legacy.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"lembatta_site_outer_buoy_complete"* is set
  - **Not:** Country flag *"lembatta_acheron_observatory_unlocked"* is set
- **Then do:**
  - Trigger event [STH_lembatta.161](https://www.stnewhorizons.org/ai/events/STH_lembatta.161.md) after 1 days
- **If the following is true:**
  - Country flag *"lembatta_site_veil_relay_complete"* is set
  - **Not:** Country flag *"lembatta_veil_relay_operation_unlocked"* is set
- **Then do:**
  - Trigger event [STH_lembatta.162](https://www.stnewhorizons.org/ai/events/STH_lembatta.162.md) after 1 days
- **If the following is true:**
  - Country flag *"lembatta_site_quarantine_world_complete"* is set
  - **Not:** Country flag *"lembatta_havenfall_monitor_unlocked"* is set
- **Then do:**
  - Trigger event [STH_lembatta.163](https://www.stnewhorizons.org/ai/events/STH_lembatta.163.md) after 1 days

## Options (9)

1. Acheron Relay Observatory: construction project available.
2. Acheron Relay Observatory: operational.
3. Sable Moon Archive: archaeological site discovered.
4. Sable Moon Archive: excavation complete.
5. Veil Relay Stabilization: construction project available.
6. Veil Relay Stabilization: complete.
7. Havenfall Quarantine Monitor: construction project available.
8. Havenfall Quarantine Monitor: operational.
9. Understood.

## Option 1 of 9: Acheron Relay Observatory: construction project available.

Button text key: `STH_lembatta.160.acheron_available`

### Shows if

The option is only shown if:

- Country flag *"lembatta_acheron_observatory_unlocked"* is set
- **Not:** Country flag *"lembatta_acheron_observatory_complete"* is set

### Effects

- *Dialog only - no gameplay effects*

## Option 2 of 9: Acheron Relay Observatory: operational.

Button text key: `STH_lembatta.160.acheron_complete`

### Shows if

The option is only shown if:

- Country flag *"lembatta_acheron_observatory_complete"* is set

### Effects

- *Dialog only - no gameplay effects*

## Option 3 of 9: Sable Moon Archive: archaeological site discovered.

Button text key: `STH_lembatta.160.sable_available`

### Shows if

The option is only shown if:

- Country flag *"lembatta_sable_moon_digsite_discovered"* is set
- **Not:** Country flag *"lembatta_sable_moon_digsite_complete"* is set

### Effects

- *Dialog only - no gameplay effects*

## Option 4 of 9: Sable Moon Archive: excavation complete.

Button text key: `STH_lembatta.160.sable_complete`

### Shows if

The option is only shown if:

- Country flag *"lembatta_sable_moon_digsite_complete"* is set

### Effects

- *Dialog only - no gameplay effects*

## Option 5 of 9: Veil Relay Stabilization: construction project available.

Button text key: `STH_lembatta.160.relay_available`

### Shows if

The option is only shown if:

- Country flag *"lembatta_veil_relay_operation_unlocked"* is set
- **Not:** Country flag *"lembatta_veil_relay_operation_complete"* is set

### Effects

- *Dialog only - no gameplay effects*

## Option 6 of 9: Veil Relay Stabilization: complete.

Button text key: `STH_lembatta.160.relay_complete`

### Shows if

The option is only shown if:

- Country flag *"lembatta_veil_relay_operation_complete"* is set

### Effects

- *Dialog only - no gameplay effects*

## Option 7 of 9: Havenfall Quarantine Monitor: construction project available.

Button text key: `STH_lembatta.160.havenfall_available`

### Shows if

The option is only shown if:

- Country flag *"lembatta_havenfall_monitor_unlocked"* is set
- **Not:** Country flag *"lembatta_havenfall_monitor_complete"* is set

### Effects

- *Dialog only - no gameplay effects*

## Option 8 of 9: Havenfall Quarantine Monitor: operational.

Button text key: `STH_lembatta.160.havenfall_complete`

### Shows if

The option is only shown if:

- Country flag *"lembatta_havenfall_monitor_complete"* is set

### Effects

- *Dialog only - no gameplay effects*

## Option 9 of 9: Understood.

Button text key: `sth_understood`

## Triggers (3)

Events this event fires:

- [Opportunity: Acheron Relay Observatory](https://www.stnewhorizons.org/ai/events/STH_lembatta.161.md) (`STH_lembatta.161`) - from the event's own effects (not a specific option)
- [Opportunity: Stabilize the Veil Relay](https://www.stnewhorizons.org/ai/events/STH_lembatta.162.md) (`STH_lembatta.162`) - from the event's own effects (not a specific option)
- [Opportunity: Establish a Havenfall Monitor](https://www.stnewhorizons.org/ai/events/STH_lembatta.163.md) (`STH_lembatta.163`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [The Beacon Speaks](https://www.stnewhorizons.org/ai/events/STH_lembatta.101.md) (`STH_lembatta.101`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Beacon Speaks](https://www.stnewhorizons.org/ai/events/STH_lembatta.101.md) (`STH_lembatta.101`)
- depth 1: [Opportunity: Acheron Relay Observatory](https://www.stnewhorizons.org/ai/events/STH_lembatta.161.md) (`STH_lembatta.161`)
- depth 2: [Lembatta Expedition Log](https://www.stnewhorizons.org/ai/events/STH_lembatta.160.md) (`STH_lembatta.160`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
