# STH_romulan_flavour.1100

- **Type:** Event
- **ID:** `STH_romulan_flavour.1100`
- **Listed in:** [Events > STH_romulan_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.1100](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.1100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_romulan_flavour` (faction: romulan, category: misc, 37 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_romulan_flavour_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Owned Pop Species:**
  - **Where:**
    - Is Species: Reman
  - **Set Citizenship Type:**
    - Empire: Root
    - Type: Slaves
    - Cooldown: **no**
  - **Set Living Standard:**
    - Empire: Root
    - Type: Basic Subsistence
    - Cooldown: **no**

## Triggered By (1)

Events that fire this event:

- [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 36 events linked by triggering. Chain start: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md)
- depth 1: [`STH_romulan_flavour.1100`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1100.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
