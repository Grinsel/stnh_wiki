# sth_tng_tech.11

- **Type:** Event
- **ID:** `sth_tng_tech.11`
- **Listed in:** [Events > sth_tng_tech](https://www.stnewhorizons.org/ai/events/groups/sth-tng-tech.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_tng_tech&selectedEvent=sth_tng_tech.11](https://www.stnewhorizons.org/events.html?namespace=sth_tng_tech&selectedEvent=sth_tng_tech.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_tng_tech` (faction: generic, category: misc, 8 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_tng_scenario_tech.txt`

## Trigger Conditions

The event can only fire if:

- Is Tng Era: OR Has Tng Era Mirror Scenario:

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "sth_tng_tech.11"*
- **For every country:**
  - **Where:**
    - Is AI-controlled
    - Country flag *"significant_power"* is set
    - **None of these:**
      - Country flag *"starting_techs_added_via_start"* is set
      - Country flag *"tng_init_start"* is set
  - Grant All Tier 4 5: **yes**
  - Set country flag *"tng_techs_added"*

## Triggered By (1)

Events that fire this event:

- [`sth_tng_tech.10`](https://www.stnewhorizons.org/ai/events/sth_tng_tech.10.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`sth_tng_tech.10`](https://www.stnewhorizons.org/ai/events/sth_tng_tech.10.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_tng_tech.10`](https://www.stnewhorizons.org/ai/events/sth_tng_tech.10.md)
- depth 1: [`sth_tng_tech.11`](https://www.stnewhorizons.org/ai/events/sth_tng_tech.11.md) <- **this event**

## Flags set by this event

`tng_techs_added`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
