# preftl.699

- **Type:** Event
- **ID:** `preftl.699`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.699](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.699)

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
- Country flag *"steam_age"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Set Pre Ftl Age Effect:**
  - PRE FTL AGE: Industrial Age
- **Increase Pre Ftl Pops By Age Effect:**
  - PRE FTL AGE: Industrial Age
- Set Graphical Culture: Industrial 01
- **The capital planet:**
  - Clear Blockers: **yes**
  - Add deposit: **Sprawling Slums**
  - Add deposit: **Industrial Wasteland**
  - **If the following is true:**
    - observation_outpost_owner exists
    - **Observation Outpost Owner:**
      - Country type is **Fail text**
  - **Then do:**
    - **Observation Outpost Owner:**
      - Trigger event [preftl.700](https://www.stnewhorizons.org/ai/events/preftl.700.md)

## Triggered By (1)

Events that fire this event:

- [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [An Industrial Revolution](https://www.stnewhorizons.org/ai/events/preftl.700.md) (`preftl.700`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 30 events linked by triggering. Chain start: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md)
- depth 1: [`preftl.699`](https://www.stnewhorizons.org/ai/events/preftl.699.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
