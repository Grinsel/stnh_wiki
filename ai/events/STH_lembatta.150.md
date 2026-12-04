# STH_lembatta.150

- **Type:** Event
- **ID:** `STH_lembatta.150`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.150](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.150)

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
  - Country flag *"lembatta_site_quarantine_world_complete"* is set
  - **Not:** Country flag *"lembatta_site_citadel_node_unlocked"* is set
  - **Not:** Country flag *"lembatta_site_citadel_node_complete"* is set
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Lembatta Citadel Node
    - Remember this as target *"lembatta_site_target"*
    - **Enable special project:**
      - Name: Reach the Citadel Node
      - Location: This
      - Owner: Root
    - **Enable special project:**
      - Name: Reach the Citadel Node
      - Location: This
      - Owner: Root
  - Set country flag *"lembatta_site_citadel_node_unlocked"*

## Triggered By (2)

Events that fire this event:

- [The Heart of the Veil](https://www.stnewhorizons.org/ai/events/STH_lembatta.60.md) (`STH_lembatta.60`) - via its own effects (not a specific option)
- [Havenfall](https://www.stnewhorizons.org/ai/events/STH_lembatta.105.md) (`STH_lembatta.105`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [The Beacon Speaks](https://www.stnewhorizons.org/ai/events/STH_lembatta.101.md) (`STH_lembatta.101`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Beacon Speaks](https://www.stnewhorizons.org/ai/events/STH_lembatta.101.md) (`STH_lembatta.101`)
- depth 1: [Opportunity: Acheron Relay Observatory](https://www.stnewhorizons.org/ai/events/STH_lembatta.161.md) (`STH_lembatta.161`)
- depth 2: [Lembatta Expedition Log](https://www.stnewhorizons.org/ai/events/STH_lembatta.160.md) (`STH_lembatta.160`)
- depth 3: [Opportunity: Establish a Havenfall Monitor](https://www.stnewhorizons.org/ai/events/STH_lembatta.163.md) (`STH_lembatta.163`)
- depth 4: [Havenfall](https://www.stnewhorizons.org/ai/events/STH_lembatta.105.md) (`STH_lembatta.105`)
- depth 5: [`STH_lembatta.150`](https://www.stnewhorizons.org/ai/events/STH_lembatta.150.md) <- **this event**

## Flags set by this event

`lembatta_site_citadel_node_unlocked`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
