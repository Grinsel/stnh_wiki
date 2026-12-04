# preftl.2100

- **Type:** Event
- **ID:** `preftl.2100`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2100](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2100)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `first_contact_dlc_situation_events.txt`

## Trigger Conditions

The event can only fire if:

- Has First Contact Dlc: **yes**
- **The owner:**
  - Is not a Gestalt Consciousness

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner -> The capital planet:**
  - **If the following is true:**
    - observation_outpost_owner exists
  - **Then do:**
    - **Observation Outpost Owner:**
      - Trigger event [preftl.2101](https://www.stnewhorizons.org/ai/events/preftl.2101.md)
    - **Observation Outpost:**
      - Set Event Locked: **yes**

## Triggers (1)

Events this event fires:

- [Nodal Consciousness Discovered](https://www.stnewhorizons.org/ai/events/preftl.2101.md) (`preftl.2101`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`preftl.2100`](https://www.stnewhorizons.org/ai/events/preftl.2100.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`preftl.2100`](https://www.stnewhorizons.org/ai/events/preftl.2100.md) <- **this event**
- depth 1: [Nodal Consciousness Discovered](https://www.stnewhorizons.org/ai/events/preftl.2101.md) (`preftl.2101`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
