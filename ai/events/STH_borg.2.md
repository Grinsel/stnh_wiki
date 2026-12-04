# STH_borg.2

- **Type:** Event
- **ID:** `STH_borg.2`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.2](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- **FROM:**
  - Is an Assimilator empire

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"has_met_the_borg"*
- **Every Owned Species:**
  - **Where:**
    - **Not:** Species flag *"species_number_set"* is set
  - Remember this as target *"unnumbered_pop_species"*
  - Set Borg Species Number: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_first_contact`

## Triggered By (1)

Events that fire this event:

- [`STH_borg.7`](https://www.stnewhorizons.org/ai/events/STH_borg.7.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_borg.7`](https://www.stnewhorizons.org/ai/events/STH_borg.7.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg.7`](https://www.stnewhorizons.org/ai/events/STH_borg.7.md)
- depth 1: [`STH_borg.2`](https://www.stnewhorizons.org/ai/events/STH_borg.2.md) <- **this event**

## Flags set by this event

`has_met_the_borg`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
