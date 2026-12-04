# sth_borg_situation.10

- **Type:** Event
- **ID:** `sth_borg_situation.10`
- **Listed in:** [Events > sth_borg_situation](https://www.stnewhorizons.org/ai/events/groups/sth-borg-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_borg_situation&selectedEvent=sth_borg_situation.10](https://www.stnewhorizons.org/events.html?namespace=sth_borg_situation&selectedEvent=sth_borg_situation.10)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `sth_borg_situation` (faction: borg, category: misc, 15 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_situation_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is an Assimilator empire

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **If the following is true:**
    - **Any Controlled Planet:**
      - Is a colony
      - **Any one of:**
        - **Not:** Is Controlled By: Owner
        - Is Artificial Planet: **no**
  - **Then do:**
    - Trigger event [sth_borg_situation.11](https://www.stnewhorizons.org/ai/events/sth_borg_situation.11.md)

## Triggers (1)

Events this event fires:

- [`sth_borg_situation.11`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.11.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`sth_borg_situation.10`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.10.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_borg_situation.10`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.10.md) <- **this event**
- depth 1: [`sth_borg_situation.11`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.11.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
