# theFederation.1219

- **Type:** Event
- **ID:** `theFederation.1219`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1219](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1219)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_mechanics.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - The source exists
  - The source's source exists
- **Then do:**
  - **If the following is true:**
    - Is at peace
    - **The source:**
      - Is at peace
  - **Then do:**
    - Trigger event [theFederation.118](https://www.stnewhorizons.org/ai/events/theFederation.118.md) after 1 days
  - **Otherwise:**
    - Trigger event [theFederation.1219](https://www.stnewhorizons.org/ai/events/theFederation.1219.md) after 180 days
- **Otherwise, if:**
  - The source's source exists
- **Then do:**
  - **The source's source:**
    - Destroy Situation: This

## Triggered By (2)

Events that fire this event:

- [\[From.GetName\] Joins the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.118.md) (`theFederation.118`) - via option 2 "Postpone accession until hostilities have ceased."
- [`theFederation.1219`](https://www.stnewhorizons.org/ai/events/theFederation.1219.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [\[From.GetName\] Joins the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.118.md) (`theFederation.118`) - from the event's own effects (not a specific option)
- [`theFederation.1219`](https://www.stnewhorizons.org/ai/events/theFederation.1219.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`)
- depth 1: [\[From.GetName\] Joins the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.118.md) (`theFederation.118`)
- depth 2: [`theFederation.1219`](https://www.stnewhorizons.org/ai/events/theFederation.1219.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
