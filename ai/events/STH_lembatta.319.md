# Accord Patrol Requested

- **Type:** Event
- **ID:** `STH_lembatta.319`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.319](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.319)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** Accord Patrol Requested (text key `STH_lembatta.319.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_lembatta_cluster2` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster2.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description

The Lembatta Accord Field Office has completed its first long-baseline review. Its staff do not recommend reopening the Ashen Veil, but they do request a single science vessel for a measured patrol of the recovered lanes. The crew will remain available for recall, while the Accord records any new signals for later study.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Country flag *"lembatta_accord_field_office_complete"* is set
- **Not:** Country flag *"lembatta_accord_patrol_active"* is set
- **Not:** Country flag *"lembatta_accord_patrol_cooldown"* is set
- **Not:** Has Special Project: Begin a Lembatta Accord Patrol
- **None of the following:**
  - **Any Situation:**
    - Is Situation Type: Patrol the Lembatta Accord

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Lembatta Outer Buoy
  - **Enable special project:**
    - Name: Begin a Lembatta Accord Patrol
    - Location: This
    - Owner: Root

## Options (1)

1. Authorize a voluntary science patrol.

## Option 1 of 1: Authorize a voluntary science patrol.

Button text key: `STH_lembatta.319.a`

## Triggered By (1)

Events that fire this event:

- [The Horizon Signal](https://www.stnewhorizons.org/ai/events/STH_lembatta.310.md) (`STH_lembatta.310`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Horizon Signal](https://www.stnewhorizons.org/ai/events/STH_lembatta.310.md) (`STH_lembatta.310`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Horizon Signal](https://www.stnewhorizons.org/ai/events/STH_lembatta.310.md) (`STH_lembatta.310`)
- depth 1: [Accord Patrol Requested](https://www.stnewhorizons.org/ai/events/STH_lembatta.319.md) (`STH_lembatta.319`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
