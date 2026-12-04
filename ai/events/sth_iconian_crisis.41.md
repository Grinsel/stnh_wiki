# \[Root.GetName\] has been reclaimed

- **Type:** Event
- **ID:** `sth_iconian_crisis.41`
- **Listed in:** [Events > sth_iconian_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-iconian-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.41](https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.41)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_iconian_crisis` (faction: generic, category: crisis, 34 events)
- **Title:** \[Root.GetName\] has been reclaimed (text key `sth_iconian_crisis.41.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_iconianGateway` ([image](https://www.stnewhorizons.org/pictures/iconianGateway.webp))
- **Source file:** `STH_iconian_events.txt`

## Description

With victory on \[Root.GetName\] we move a step closer to pushing the Iconian invaders out of our territory and freeing our people from their clutches.

With every planet that we reclaim across the galaxy their hold over us weakens.

## Trigger Conditions

The event can only fire if:

- Global flag *"iconian_crisis_ongoing"* is set
- **Not:** Global flag *"iconian_crisis_finished"* is set
- **FROM:**
  - Country flag *"iconian_empire"* is set

## Options (1)

1. An important victory.

## Option 1 of 1: An important victory.

Button text key: `sth_iconian_crisis.41.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"iconian_crisis_starting_country"* is set
  - **Add Event Chain Counter:**
    - Event Chain: Iconian Crisis Chain
    - Counter: Number of Invaded Worlds
    - `amount = -1`
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"iconian_empire"* is set
    - **If the following is true:**
      - Owned planets: fewer than 2
    - **Then do:**
      - Trigger event [sth_iconian_crisis.42](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.42.md) after 10 days

### Triggers events

- [`sth_iconian_crisis.42`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.42.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_colony_attackers_win`

## Triggers (1)

Events this event fires:

- [`sth_iconian_crisis.42`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.42.md) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [\[Root.GetName\] has been reclaimed](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.41.md) (`sth_iconian_crisis.41`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[Root.GetName\] has been reclaimed](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.41.md) (`sth_iconian_crisis.41`) <- **this event**
- depth 1: [`sth_iconian_crisis.42`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.42.md)
- depth 2: [Iconian Empire Defeated](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.43.md) (`sth_iconian_crisis.43`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `iconian_crisis_chain`

- **Title:** none in the data
- **Counters:** `iconian_num_invaded_planets` (goal )
- **Picture:** `sth_GFX_evt_iconianProbe`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (2):** [\[FromFrom.GetName\] has fallen](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.40.md) (`sth_iconian_crisis.40`), [Iconian Empire Defeated](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.43.md) (`sth_iconian_crisis.43`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
