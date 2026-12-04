# fedev.499

- **Type:** Event
- **ID:** `fedev.499`
- **Listed in:** [Events > fedev](https://www.stnewhorizons.org/ai/events/groups/fedev.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=fedev&selectedEvent=fedev.499](https://www.stnewhorizons.org/events.html?namespace=fedev&selectedEvent=fedev.499)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `fedev` (faction: generic, category: misc, 3 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `federations_events.txt`

## Trigger Conditions

The event can only fire if:

- **The federation:**
  - **For any member where:**
    - Is player-controlled
    - **None of these:**
      - Has origin **Common Ground**
      - Has origin **Hegemon**
  - **Count Member:**
    - `count = 2`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"fed_founder_1"*
- **The source:**
  - Remember this as target *"fed_founder_2"*
- **The federation:**
  - **Every Member:**
    - **Where:**
      - Is player-controlled
    - Trigger event [fedev.500](https://www.stnewhorizons.org/ai/events/fedev.500.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_join_federation`

## Triggers (1)

Events this event fires:

- [A New Federation](https://www.stnewhorizons.org/ai/events/fedev.500.md) (`fedev.500`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`fedev.499`](https://www.stnewhorizons.org/ai/events/fedev.499.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`fedev.499`](https://www.stnewhorizons.org/ai/events/fedev.499.md) <- **this event**
- depth 1: [A New Federation](https://www.stnewhorizons.org/ai/events/fedev.500.md) (`fedev.500`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
