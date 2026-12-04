# STH_dominion_story.220

- **Type:** Event
- **ID:** `STH_dominion_story.220`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.220](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.220)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_dominion_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Target "the dominion" exists
- **THIS:**
  - **The owner:**
    - Country flag *"wormhole_truce_2"* is set
- **FROM:**
  - Star flag *"idran_system"* is set
- **FROMFROM:**
  - Star flag *"bajoran_homeworld"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Remove country flag *"wormhole_truce_1"*
- **Target "the dominion":**
  - Remove country flag *"wormhole_truce_2"*
  - Trigger event [STH_dominion_story.223](https://www.stnewhorizons.org/ai/events/STH_dominion_story.223.md) after 3 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_wormhole`

## Triggers (1)

Events this event fires:

- [Truce broken!](https://www.stnewhorizons.org/ai/events/STH_dominion_story.223.md) (`STH_dominion_story.223`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_dominion_story.220`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.220.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_story.220`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.220.md) <- **this event**
- depth 1: [Truce broken!](https://www.stnewhorizons.org/ai/events/STH_dominion_story.223.md) (`STH_dominion_story.223`)
- depth 2: [`STH_dominion_story.221`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.221.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
