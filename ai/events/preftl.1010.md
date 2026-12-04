# preftl.1010

- **Type:** Event
- **ID:** `preftl.1010`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.1010](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.1010)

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

- Situation Progress: at least 960
- **Not:** Has Situation Flag: Has Ongoing Observation Event Chain
- **The owner:**
  - Country flag *"early_space_age"* is set
  - **The capital planet:**
    - Is Artificial: **no**
  - **Not:** Has origin **Mechanist**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Trigger event [preftl.1015](https://www.stnewhorizons.org/ai/events/preftl.1015.md)
  - **The capital planet -> Observation Outpost:**
    - Set Event Locked: **yes**
- Set Situation Flag: Has Ongoing Observation Event Chain

## Triggers (1)

Events this event fires:

- [`preftl.1015`](https://www.stnewhorizons.org/ai/events/preftl.1015.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`preftl.1010`](https://www.stnewhorizons.org/ai/events/preftl.1010.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`preftl.1010`](https://www.stnewhorizons.org/ai/events/preftl.1010.md) <- **this event**
- depth 1: [`preftl.1015`](https://www.stnewhorizons.org/ai/events/preftl.1015.md)
- depth 2: [Robotic Uprising](https://www.stnewhorizons.org/ai/events/preftl.1020.md) (`preftl.1020`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
