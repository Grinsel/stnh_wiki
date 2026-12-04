# action.110

- **Type:** Event
- **ID:** `action.110`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.110](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.110)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `on_action_events.txt`

## Trigger Conditions

The event can only fire if:

- Is a normal country
- **The source:**
  - Is a normal country

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The source:**
    - Country flag *"has_market_access"* is set
  - **Not:** Country flag *"has_market_access"* is set
  - Is not homicidal
- **Then do:**
  - Trigger event [action.115](https://www.stnewhorizons.org/ai/events/action.115.md) after 30 days
- **Otherwise, if:**
  - **The source:**
    - **Not:** Country flag *"has_market_access"* is set
    - Is not homicidal
  - Country flag *"has_market_access"* is set
- **Then do:**
  - **The source:**
    - Trigger event [action.115](https://www.stnewhorizons.org/ai/events/action.115.md) after 30 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_post_communications_established`

## Triggers (1)

Events this event fires:

- [Galactic Market](https://www.stnewhorizons.org/ai/events/action.115.md) (`action.115`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`action.110`](https://www.stnewhorizons.org/ai/events/action.110.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`action.110`](https://www.stnewhorizons.org/ai/events/action.110.md) <- **this event**
- depth 1: [Galactic Market](https://www.stnewhorizons.org/ai/events/action.115.md) (`action.115`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
