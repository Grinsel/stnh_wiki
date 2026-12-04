# We have exhausted a group of prey...

- **Type:** Event
- **ID:** `STH_hirogen_mechanics.2`
- **Listed in:** [Events > STH_hirogen_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hirogen-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hirogen_mechanics&selectedEvent=STH_hirogen_mechanics.2](https://www.stnewhorizons.org/events.html?namespace=STH_hirogen_mechanics&selectedEvent=STH_hirogen_mechanics.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hirogen_mechanics` (faction: hirogen, category: misc, 5 events)
- **Title:** none in the event data; the wiki's event list names it after the localisation key `STH_hirogen_mechanics.2.name`
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_hirogen_mechanics.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **25:**
    - **Modifier:**
      - `factor = 1.6`
      - **The owner:**
        - **For any owned leader where:**
          - Is Councilor: **yes**
          - Is Councilor Type: Master of the Hunt
    - **The owner:**
      - Trigger event [STH_hirogen_mechanics.3](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.3.md) after 5 days
  - **50:**
    - **Modifier:**
      - `factor = 0.8`
      - **The owner:**
        - **For any owned leader where:**
          - Is Councilor: **yes**
          - Is Councilor Type: Master of the Hunt
    - **The owner:**
      - Trigger event [STH_hirogen_mechanics.4](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.4.md) after 5 days
  - **25:**
    - **Modifier:**
      - `factor = 0.5`
      - **The owner:**
        - **For any owned leader where:**
          - Is Councilor: **yes**
          - Is Councilor Type: Master of the Hunt
    - **The owner:**
      - Trigger event [STH_hirogen_mechanics.5](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.5.md) after 5 days

## Triggered By (1)

Events that fire this event:

- [`STH_hirogen_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.1.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [The hunt goes well](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.3.md) (`STH_hirogen_mechanics.3`) - from the event's own effects (not a specific option)
- [The hunt is successful](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.4.md) (`STH_hirogen_mechanics.4`) - from the event's own effects (not a specific option)
- [The prey was too cunning](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.5.md) (`STH_hirogen_mechanics.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_hirogen_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hirogen_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.1.md)
- depth 1: [We have exhausted a group of prey...](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.2.md) (`STH_hirogen_mechanics.2`) <- **this event**
- depth 2: [The hunt goes well](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.3.md) (`STH_hirogen_mechanics.3`)
- depth 2: [The hunt is successful](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.4.md) (`STH_hirogen_mechanics.4`)
- depth 2: [The prey was too cunning](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.5.md) (`STH_hirogen_mechanics.5`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
