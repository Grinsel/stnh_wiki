# STH_performance.1

- **Type:** Event
- **ID:** `STH_performance.1`
- **Listed in:** [Events > STH_performance](https://www.stnewhorizons.org/ai/events/groups/sth-performance.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.1](https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.1)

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
  - Country flag *"the_borg_collective"* is set
- **Not:** Country type is **Unaffected Race**
- Country flag *"has_met_the_borg"* is set
- **Not:** Country flag *"perf_cb_borg_scan_cooldown"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"perf_cb_borg_scan_cooldown"* (120 days)
- **If the following is true:**
  - **For any country where:**
    - Is an Assimilator empire
    - **Any one of:**
      - Is Neighbor Of: Root
      - **The root scope:**
        - **Not:** Is the same as Two scopes back
        - Is Neighbor Of: Prevprev
        - **For any relation where:**
          - Is In Federation With: Prev OR Has Overlord: Prev
          - **Not:** Is the same as Two scopes back
          - Is Neighbor Of: Prevprev
- **Then do:**
  - Set country flag *"perf_borg_assimilation_defence"*
- **Otherwise:**
  - Remove country flag *"perf_borg_assimilation_defence"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_war`
- `on_post_communications_established`

## Triggered By (1)

Events that fire this event:

- [`sth_perf_opt.1`](https://www.stnewhorizons.org/ai/events/sth_perf_opt.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`sth_perf_opt.1`](https://www.stnewhorizons.org/ai/events/sth_perf_opt.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_perf_opt.1`](https://www.stnewhorizons.org/ai/events/sth_perf_opt.1.md)
- depth 1: [`STH_performance.1`](https://www.stnewhorizons.org/ai/events/STH_performance.1.md) <- **this event**

## Flags set by this event

`perf_borg_assimilation_defence`, `perf_cb_borg_scan_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
