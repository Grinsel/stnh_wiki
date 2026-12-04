# preftl.2000

- **Type:** Event
- **ID:** `preftl.2000`
- **Listed in:** [Events > preftl](groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2000](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2000)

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
  - Current Awareness Level: fewer than full
  - Has Blocked Random Devastating Pre Ftl Events: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner -> The capital planet:**
  - **If the following is true:**
    - observation_outpost_owner exists
  - **Then do:**
    - **Observation Outpost Owner:**
      - Trigger event [preftl.2001](preftl.2001.md)
    - **Observation Outpost:**
      - Set Event Locked: **yes**

## Triggers (1)

Events this event fires:

- [Outbreak](preftl.2001.md) (`preftl.2001`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`preftl.2000`](preftl.2000.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`preftl.2000`](preftl.2000.md) <- **this event**
- depth 1: [Outbreak](preftl.2001.md) (`preftl.2001`)
- depth 2: [Accidental Outbreak](preftl.2155.md) (`preftl.2155`)

---

[Events index](index.md) | [All areas](../index.md)
