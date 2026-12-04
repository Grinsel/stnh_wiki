# action.61

- **Type:** Event
- **ID:** `action.61`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.61](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.61)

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

- Is independent
- Is a normal country OR Country type is **Unaffected Race** OR Country flag *"stnh_sleeping_giant"* is set
- **Not:** Country flag *"silence_destroy_event"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Is a normal country
- **Then do:**
  - **Every Playable Country:**
    - **Where:**
      - Has communications with The root scope
      - **Not:** Is the same as The root scope
    - Trigger event [action.62](https://www.stnewhorizons.org/ai/events/action.62.md)
  - **Random Playable Country:**
    - Trigger event [observer.2](https://www.stnewhorizons.org/ai/events/observer.2.md)
- **Otherwise:**
  - **Every Playable Country:**
    - **Where:**
      - Has communications with The root scope
      - **Not:** Is the same as The root scope
    - Trigger event [action.63](https://www.stnewhorizons.org/ai/events/action.63.md)
  - **Random Playable Country:**
    - Trigger event [observer.3](https://www.stnewhorizons.org/ai/events/observer.3.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_country_destroyed`

## Triggers (2)

Events this event fires:

- [End of the \[LastKilledCountryName\]](https://www.stnewhorizons.org/ai/events/action.62.md) (`action.62`) - from the event's own effects (not a specific option)
- [End of the \[LastKilledCountryName\]](https://www.stnewhorizons.org/ai/events/action.63.md) (`action.63`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`action.61`](https://www.stnewhorizons.org/ai/events/action.61.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`action.61`](https://www.stnewhorizons.org/ai/events/action.61.md) <- **this event**
- depth 1: [End of the \[LastKilledCountryName\]](https://www.stnewhorizons.org/ai/events/action.62.md) (`action.62`)
- depth 1: [End of the \[LastKilledCountryName\]](https://www.stnewhorizons.org/ai/events/action.63.md) (`action.63`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
