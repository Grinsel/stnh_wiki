# STH_synthetics.17

- **Type:** Event
- **ID:** `STH_synthetics.17`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.17](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.17)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_synthetic_revolution_events.txt`

## Trigger Conditions

The event can only fire if:

- Global flag *"the_la_sirena_ongoing"* is set
- The source's source exists
- **The source's source:**
  - Ship flag *"the_la_sirena"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Target "la sirena crew leader" exists
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"la_sirena_crew_leader"* is set
    - **The owner:**
      - Trigger event [STH_synthetics.18](https://www.stnewhorizons.org/ai/events/STH_synthetics.18.md) after 3 days
  - **Pick a random owned fleet:**
    - **Where:**
      - **The leader:**
        - Leader flag *"la_sirena_crew_leader"* is set
    - Set fleet flag *"the_la_sirena"*
  - **Pick a random owned ship:**
    - **Where:**
      - **The leader:**
        - Leader flag *"la_sirena_crew_leader"* is set
    - Set ship flag *"the_la_sirena"*
- **Otherwise:**
  - Trigger event [STH_synthetics.19](https://www.stnewhorizons.org/ai/events/STH_synthetics.19.md) after 3 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_destroyed_victim`

## Triggers (2)

Events this event fires:

- [La Sirena Destroyed](https://www.stnewhorizons.org/ai/events/STH_synthetics.18.md) (`STH_synthetics.18`) - from the event's own effects (not a specific option)
- [A new leader takes on the mantel](https://www.stnewhorizons.org/ai/events/STH_synthetics.19.md) (`STH_synthetics.19`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_synthetics.17`](https://www.stnewhorizons.org/ai/events/STH_synthetics.17.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_synthetics.17`](https://www.stnewhorizons.org/ai/events/STH_synthetics.17.md) <- **this event**
- depth 1: [La Sirena Destroyed](https://www.stnewhorizons.org/ai/events/STH_synthetics.18.md) (`STH_synthetics.18`)
- depth 1: [A new leader takes on the mantel](https://www.stnewhorizons.org/ai/events/STH_synthetics.19.md) (`STH_synthetics.19`)

## Flags set by this event

`the_la_sirena`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
