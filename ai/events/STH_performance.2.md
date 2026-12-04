# STH_performance.2

- **Type:** Event
- **ID:** `STH_performance.2`
- **Listed in:** [Events > STH_performance](https://www.stnewhorizons.org/ai/events/groups/sth-performance.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.2](https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_performance` (faction: generic, category: misc, 25 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_performance.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Has authority type **Corporate**
  - Has valid civic: **Criminal Heritage**
  - Country flag *"orion_free_states"* is set
- **Then do:**
  - Set country flag *"criminal_syndicate"*
- **Otherwise:**
  - Remove country flag *"criminal_syndicate"*
- **If the following is true:**
  - Has Diplomacy Level 3: **yes**
- **Then do:**
  - Set country flag *"perf_has_full_diplomacy"*
- **Otherwise:**
  - Remove country flag *"perf_has_full_diplomacy"*
- **If the following is true:**
  - Has Diplomacy Level 2: **yes**
- **Then do:**
  - Set country flag *"perf_has_partial_diplomacy"*
- **Otherwise:**
  - Remove country flag *"perf_has_partial_diplomacy"*
- **If the following is true:**
  - Has Diplomacy Level 1: **yes**
- **Then do:**
  - Set country flag *"perf_has_min_diplomacy"*
- **Otherwise:**
  - Remove country flag *"perf_has_min_diplomacy"*
- Stnh Refresh Country Classification Caches: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_game_start_country`
- `on_post_government_changed`
- `on_yearly_pulse_country`

## Flags set by this event

`criminal_syndicate`, `perf_has_full_diplomacy`, `perf_has_min_diplomacy`, `perf_has_partial_diplomacy`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
