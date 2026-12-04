# STH_performance.7

- **Type:** Event
- **ID:** `STH_performance.7`
- **Listed in:** [Events > STH_performance](https://www.stnewhorizons.org/ai/events/groups/sth-performance.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.7](https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_performance` (faction: generic, category: misc, 25 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_performance.txt`

## Trigger Conditions

The event can only fire if:

- **For any country where:**
  - Country flag *"undine_vanguard"* is set
- **Not:** Country type is **Unaffected Race**
- Country flag *"has_met_the_undine"* is set
- **Not:** Country flag *"perf_cb_undine_scan_cooldown"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"perf_cb_undine_scan_cooldown"* (120 days)
- **If the following is true:**
  - **For any country where:**
    - Country flag *"undine_vanguard"* is set
    - **Any one of:**
      - Is Neighbor Of: Root
      - **The root scope:**
        - **Not:** Is the same as Two scopes back
        - Is Neighbor Of: Prevprev
        - **Any Owned Megastructure:**
          - Is Megastructure Type: Fluidic Rift Generator OR Is Megastructure Type: Fluidic Rift Gateway
        - **Any System:**
          - Is owned by FROM
          - **Any System Megastructure:**
            - Is Megastructure Type: Fluidic Rift Generator OR Is Megastructure Type: Fluidic Rift Gateway
- **Then do:**
  - Set country flag *"perf_undine_purge_defence"*
- **Otherwise:**
  - Remove country flag *"perf_undine_purge_defence"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_war`
- `on_post_communications_established`

## Triggered By (1)

Events that fire this event:

- [`sth_perf_opt.7`](https://www.stnewhorizons.org/ai/events/sth_perf_opt.7.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`sth_perf_opt.7`](https://www.stnewhorizons.org/ai/events/sth_perf_opt.7.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_perf_opt.7`](https://www.stnewhorizons.org/ai/events/sth_perf_opt.7.md)
- depth 1: [`STH_performance.7`](https://www.stnewhorizons.org/ai/events/STH_performance.7.md) <- **this event**

## Flags set by this event

`perf_cb_undine_scan_cooldown`, `perf_undine_purge_defence`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
