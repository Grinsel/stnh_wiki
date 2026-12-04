# STH_synthetics.9

- **Type:** Event
- **ID:** `STH_synthetics.9`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.9](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.9)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_synthetic_revolution_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"romulan_star_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"la_sirena_crew_ashaDahj_alive"* is set
- **Then do:**
  - Trigger event [STH_synthetics.10](https://www.stnewhorizons.org/ai/events/STH_synthetics.10.md) after 5 days
- **If the following is true:**
  - Country flag *"la_sirena_crew_ashaDahj_dead"* is set
- **Then do:**
  - Trigger event [STH_synthetics.11](https://www.stnewhorizons.org/ai/events/STH_synthetics.11.md) after 5 days

## Triggered By (1)

Events that fire this event:

- [The La Sirena](https://www.stnewhorizons.org/ai/events/STH_synthetics.8.md) (`STH_synthetics.8`) - via option 1 "Pay a bit extra to ensure we get the best.", option 2 "Pay the dealer the money.", option 3 "Obtain La Sirena.", option 4 "Pay the fee."

## Triggers (2)

Events this event fires:

- [Stardust City Rag](https://www.stnewhorizons.org/ai/events/STH_synthetics.10.md) (`STH_synthetics.10`) - from the event's own effects (not a specific option)
- [Stardust City Rag](https://www.stnewhorizons.org/ai/events/STH_synthetics.11.md) (`STH_synthetics.11`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Remembrance](https://www.stnewhorizons.org/ai/events/STH_synthetics.5.md) (`STH_synthetics.5`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Remembrance](https://www.stnewhorizons.org/ai/events/STH_synthetics.5.md) (`STH_synthetics.5`)
- depth 1: [Dahj Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.6.md) (`STH_synthetics.6`)
- depth 1: [Dahj Asha Dies!](https://www.stnewhorizons.org/ai/events/STH_synthetics.7.md) (`STH_synthetics.7`)
- depth 2: [The La Sirena](https://www.stnewhorizons.org/ai/events/STH_synthetics.8.md) (`STH_synthetics.8`)
- depth 3: [`STH_synthetics.9`](https://www.stnewhorizons.org/ai/events/STH_synthetics.9.md) <- **this event**
- depth 4: [Stardust City Rag](https://www.stnewhorizons.org/ai/events/STH_synthetics.10.md) (`STH_synthetics.10`)
- depth 4: [Stardust City Rag](https://www.stnewhorizons.org/ai/events/STH_synthetics.11.md) (`STH_synthetics.11`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
