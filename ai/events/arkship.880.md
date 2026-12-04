# arkship.880

- **Type:** Event
- **ID:** `arkship.880`
- **Listed in:** [Events > arkship](https://www.stnewhorizons.org/ai/events/groups/arkship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=arkship&selectedEvent=arkship.880](https://www.stnewhorizons.org/events.html?namespace=arkship&selectedEvent=arkship.880)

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
  - **None of the following:**
    - **Any Owned Contract:**
      - **Issuer:**
        - Is the same as The source's source -> Space Owner
- **Any one of:**
  - Is Cloaked: **no**
  - **All of:**
    - Is Cloaked: **yes**
    - **The source -> Starbase:**
      - Has Cloaking Detection: at least root.trigger:has_cloaking_strength
- **Not:** Fleet flag *"supress_nomad_border_notification"* is set
- **The source's source -> Space Owner:**
  - **Not:** Is the same as The root scope -> The owner
  - Country type is **Fail text**
  - Has Closed Borders: Root.Owner
  - Has communications with The root scope -> The owner
  - **Not:** Is at war with The root scope -> The owner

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
        - Country flag *"our_arkship_crossing_closed_borders"* is set
        - *@event_target = true*
        - `arkship_breached_empire = true`
    - **Then do:**
      - Set country flag *"our_arkship_crossing_closed_borders"*
      - *@event_target = true*
      - `arkship_breached_empire = true`
      - Trigger event [arkship.885](https://www.stnewhorizons.org/ai/events/arkship.885.md)
    - **Otherwise:**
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

- [Crossing the Breach](https://www.stnewhorizons.org/ai/events/arkship.885.md) (`arkship.885`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`arkship.880`](https://www.stnewhorizons.org/ai/events/arkship.880.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`arkship.880`](https://www.stnewhorizons.org/ai/events/arkship.880.md) <- **this event**
- depth 1: [Crossing the Breach](https://www.stnewhorizons.org/ai/events/arkship.885.md) (`arkship.885`)

## Flags set by this event

`our_arkship_breached_closed_borders_recently`, `our_arkship_crossing_closed_borders`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
