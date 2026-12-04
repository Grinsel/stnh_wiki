# preftl.999

- **Type:** Event
- **ID:** `preftl.999`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.999](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.999)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `first_contact_dlc_situation_events.txt`

## Trigger Conditions

The event can only fire if:

- Country type is **Primitive**
- Country flag *"atomic_age"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Set Pre Ftl Age Effect:**
  - PRE FTL AGE: Early Space Age
- **Increase Pre Ftl Pops By Age Effect:**
  - PRE FTL AGE: Early Space Age
- **The capital planet:**
  - **If the following is true:**
    - observation_outpost_owner exists
    - **Observation Outpost Owner:**
      - Country type is **Fail text**
  - **Then do:**
    - **Observation Outpost Owner:**
      - Trigger event [preftl.1000](https://www.stnewhorizons.org/ai/events/preftl.1000.md)

## Triggered By (1)

Events that fire this event:

- [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [First Satellite](https://www.stnewhorizons.org/ai/events/preftl.1000.md) (`preftl.1000`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 30 events linked by triggering. Chain start: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md)
- depth 1: [`preftl.999`](https://www.stnewhorizons.org/ai/events/preftl.999.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
