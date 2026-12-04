# STH_lembatta.140

- **Type:** Event
- **ID:** `STH_lembatta.140`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.140](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.140)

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
  - Country flag *"lembatta_site_veil_relay_complete"* is set
  - **Not:** Country flag *"lembatta_site_quarantine_world_unlocked"* is set
  - **Not:** Country flag *"lembatta_site_quarantine_world_complete"* is set
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Lembatta Quarantine World
    - Remember this as target *"lembatta_site_target"*
    - **Enable special project:**
      - Name: Investigate Havenfall
      - Location: This
      - Owner: Root
    - **Enable special project:**
      - Name: Investigate Havenfall
      - Location: This
      - Owner: Root
  - Set country flag *"lembatta_site_quarantine_world_unlocked"*

## Triggered By (2)

Events that fire this event:

- [The Quarantine Horizon](https://www.stnewhorizons.org/ai/events/STH_lembatta.50.md) (`STH_lembatta.50`) - via its own effects (not a specific option)
- [The Veil Relay](https://www.stnewhorizons.org/ai/events/STH_lembatta.104.md) (`STH_lembatta.104`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [The Beacon Speaks](https://www.stnewhorizons.org/ai/events/STH_lembatta.101.md) (`STH_lembatta.101`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Beacon Speaks](https://www.stnewhorizons.org/ai/events/STH_lembatta.101.md) (`STH_lembatta.101`)
- depth 1: [Opportunity: Acheron Relay Observatory](https://www.stnewhorizons.org/ai/events/STH_lembatta.161.md) (`STH_lembatta.161`)
- depth 2: [Lembatta Expedition Log](https://www.stnewhorizons.org/ai/events/STH_lembatta.160.md) (`STH_lembatta.160`)
- depth 3: [Opportunity: Stabilize the Veil Relay](https://www.stnewhorizons.org/ai/events/STH_lembatta.162.md) (`STH_lembatta.162`)
- depth 4: [The Veil Relay](https://www.stnewhorizons.org/ai/events/STH_lembatta.104.md) (`STH_lembatta.104`)
- depth 5: [`STH_lembatta.140`](https://www.stnewhorizons.org/ai/events/STH_lembatta.140.md) <- **this event**

## Flags set by this event

`lembatta_site_quarantine_world_unlocked`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
