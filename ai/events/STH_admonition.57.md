# STH_admonition.57

- **Type:** Event
- **ID:** `STH_admonition.57`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.57](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.57)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_admonition_events.txt`

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - **The owner:**
    - Country flag *"romulan_borg_artifact_claimed"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - **The leader:**
    - Gain trait: **Assimilated**
    - +3000 Add Experience
    - Set leader flag *"sth_borg_artifact_leader_assimilated"*
    - Remember this as target *"sth_borg_artifact_leader_assimilated"*
    - Exile leader as: sth_borg_artifact_leader_assimilated_1
- **The owner:**
  - Trigger event [STH_admonition.56](https://www.stnewhorizons.org/ai/events/STH_admonition.56.md)

## Triggers (1)

Events this event fires:

- [Borg Ship Active!](https://www.stnewhorizons.org/ai/events/STH_admonition.56.md) (`STH_admonition.56`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_admonition.57`](https://www.stnewhorizons.org/ai/events/STH_admonition.57.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_admonition.57`](https://www.stnewhorizons.org/ai/events/STH_admonition.57.md) <- **this event**
- depth 1: [Borg Ship Active!](https://www.stnewhorizons.org/ai/events/STH_admonition.56.md) (`STH_admonition.56`)

## Flags set by this event

`sth_borg_artifact_leader_assimilated`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
