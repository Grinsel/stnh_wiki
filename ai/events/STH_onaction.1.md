# STH_onaction.1

- **Type:** Event
- **ID:** `STH_onaction.1`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.1](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_onaction_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Is a normal country
  - **The source:**
    - Country flag *"edo_god_country"* is set
    - **For any owned fleet where:**
      - Fleet flag *"edo_god_fleet"* is set
- **Then do:**
  - **The source:**
    - **Pick a random owned fleet:**
      - **Where:**
        - Fleet flag *"edo_god_fleet"* is set
      - Remember this as target *"edo_god_fleet"*
  - Trigger event [STH_galactic_features.1500](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1500.md)

## Triggers (1)

Events this event fires:

- [Rubicun Guardian](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1500.md) (`STH_galactic_features.1500`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_onaction.1`](https://www.stnewhorizons.org/ai/events/STH_onaction.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_onaction.1`](https://www.stnewhorizons.org/ai/events/STH_onaction.1.md) <- **this event**
- depth 1: [Rubicun Guardian](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1500.md) (`STH_galactic_features.1500`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
