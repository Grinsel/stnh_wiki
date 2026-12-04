# arkship.910

- **Type:** Event
- **ID:** `arkship.910`
- **Listed in:** [Events > arkship](https://www.stnewhorizons.org/ai/events/groups/arkship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=arkship&selectedEvent=arkship.910](https://www.stnewhorizons.org/events.html?namespace=arkship&selectedEvent=arkship.910)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `arkship` (faction: generic, category: misc, 15 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `nomads_arkship_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is Nomadic: **yes**
- **The source's source -> Space Owner:**
  - Has communications with The root scope -> The owner
  - Is a Fallen Empire
  - **Not:** Is at war with The root scope -> The owner
- **Not:** Fleet flag *"supress_nomad_border_notification"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source -> Space Owner:**
  - Remember this as target *"arkship_breached_empire"*
- **The owner:**
  - **If the following is true:**
    - **None of the following:**
      - Country flag *"our_arkship_breached_closed_borders_recently"* is set
      - *@event_target = true*
      - `arkship_breached_empire = true`
  - **Then do:**
    - Set country flag *"our_arkship_breached_closed_borders_recently"* (3 years)
    - **If the following is true:**
      - **None of the following:**
        - Country flag *"arkship_meets_fallen_empire"* is set
        - *@event_target = true*
        - `arkship_breached_empire = true`
    - **Then do:**
      - Set country flag *"arkship_meets_fallen_empire"*
      - *@event_target = true*
      - `arkship_breached_empire = true`
      - Trigger event [arkship.915](https://www.stnewhorizons.org/ai/events/arkship.915.md)
    - **Otherwise:**
      - **The owner:**
        - **Create Message:**
          - Type: MESSAGE OUR ARKSHIP BREACHED BORDERS
          - Localization: Our presence has been detected in the \[FromFrom.GetName\] system. We are being monitored.
          - `days = 5`
          - **Target:** from

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_crossing_border`

## Triggers (1)

Events this event fires:

- [An Ancient Power](https://www.stnewhorizons.org/ai/events/arkship.915.md) (`arkship.915`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`arkship.910`](https://www.stnewhorizons.org/ai/events/arkship.910.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`arkship.910`](https://www.stnewhorizons.org/ai/events/arkship.910.md) <- **this event**
- depth 1: [An Ancient Power](https://www.stnewhorizons.org/ai/events/arkship.915.md) (`arkship.915`)

## Flags set by this event

`arkship_meets_fallen_empire`, `our_arkship_breached_closed_borders_recently`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
