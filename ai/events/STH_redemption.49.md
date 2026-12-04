# STH_redemption.49

- **Type:** Event
- **ID:** `STH_redemption.49`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.49](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.49)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_redemption_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - **The leader:**
    - +150 Add Experience
- **The owner:**
  - Trigger event [STH_redemption.50](https://www.stnewhorizons.org/ai/events/STH_redemption.50.md) after 10 days
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Klingon Civil War.
    - Set Situation Locked: **no**

## Triggers (1)

Events this event fires:

- [Rebel Attack](https://www.stnewhorizons.org/ai/events/STH_redemption.50.md) (`STH_redemption.50`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [The New Chancellor](https://www.stnewhorizons.org/ai/events/STH_redemption.47.md) (`STH_redemption.47`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The New Chancellor](https://www.stnewhorizons.org/ai/events/STH_redemption.47.md) (`STH_redemption.47`)
- depth 1: [Message from the Klingon Empire](https://www.stnewhorizons.org/ai/events/STH_redemption.48.md) (`STH_redemption.48`)
- depth 1: [Rebel Attack](https://www.stnewhorizons.org/ai/events/STH_redemption.50.md) (`STH_redemption.50`)
- depth 2: [`STH_redemption.49`](https://www.stnewhorizons.org/ai/events/STH_redemption.49.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
