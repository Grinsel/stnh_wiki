# STH_tng_mu.11

- **Type:** Event
- **ID:** `STH_tng_mu.11`
- **Listed in:** [Events > STH_tng_mu](https://www.stnewhorizons.org/ai/events/groups/sth-tng-mu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tng_mu&selectedEvent=STH_tng_mu.11](https://www.stnewhorizons.org/events.html?namespace=STH_tng_mu&selectedEvent=STH_tng_mu.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tng_mu` (faction: generic, category: misc, 12 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_tng_mu_scenario_mechanics.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"terran_empire"* is set
  - Trigger event [STH_MirrorUniverse_tng_event.1](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.1.md) after 600 days (random delay up to 180 days)
  - Trigger event [STH_tng_mu.20](https://www.stnewhorizons.org/ai/events/STH_tng_mu.20.md) after 15 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_cardassian_alliance"* is set
  - Trigger event [STH_tng_mu.21](https://www.stnewhorizons.org/ai/events/STH_tng_mu.21.md) after 15 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"coalition_of_hope"* is set
  - Trigger event [STH_tng_mu.22](https://www.stnewhorizons.org/ai/events/STH_tng_mu.22.md) after 15 days
- **Pick a random system:**
  - **Where:**
    - Star flag *"altamid_system"* is set
  - Remove star flag *"event_sealed"*
  - Remove modifier **"Sealed System"**

## Triggered By (1)

Events that fire this event:

- [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`) - via option 5 "Create all Minors and Warp-Capables."

## Triggers (4)

Events this event fires:

- [Mysterious Contact](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.1.md) (`STH_MirrorUniverse_tng_event.1`) - from the event's own effects (not a specific option)
- [Terran Resistance](https://www.stnewhorizons.org/ai/events/STH_tng_mu.20.md) (`STH_tng_mu.20`) - from the event's own effects (not a specific option)
- [Klingon-Cardassian Alliance](https://www.stnewhorizons.org/ai/events/STH_tng_mu.21.md) (`STH_tng_mu.21`) - from the event's own effects (not a specific option)
- [Republic of Hope](https://www.stnewhorizons.org/ai/events/STH_tng_mu.22.md) (`STH_tng_mu.22`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng_mu.11`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.11.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
