# preftl.1030

- **Type:** Event
- **ID:** `preftl.1030`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.1030](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.1030)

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

- Is a primitive civilization
- **The source:**
  - Country flag *"pre_ftl_robot_uprising"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Situation:**
  - **Where:**
    - Is Situation Type: Technological Progression
  - +96 Add Situation Progress
  - Remove Situation Flag: Has Ongoing Observation Event Chain
- **The source's source:**
  - **If the following is true:**
    - observation_outpost_owner exists
  - **Then do:**
    - **Observation Outpost Owner:**
      - Trigger event [preftl.1035](https://www.stnewhorizons.org/ai/events/preftl.1035.md)
- **The capital planet -> Observation Outpost:**
  - Set Event Locked: **no**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_colony_defenders_win`

## Triggers (1)

Events this event fires:

- [Failed Robotic Uprising](https://www.stnewhorizons.org/ai/events/preftl.1035.md) (`preftl.1035`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`preftl.1030`](https://www.stnewhorizons.org/ai/events/preftl.1030.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`preftl.1030`](https://www.stnewhorizons.org/ai/events/preftl.1030.md) <- **this event**
- depth 1: [Failed Robotic Uprising](https://www.stnewhorizons.org/ai/events/preftl.1035.md) (`preftl.1035`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
