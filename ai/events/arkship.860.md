# arkship.860

- **Type:** Event
- **ID:** `arkship.860`
- **Listed in:** [Events > arkship](https://www.stnewhorizons.org/ai/events/groups/arkship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=arkship&selectedEvent=arkship.860](https://www.stnewhorizons.org/events.html?namespace=arkship&selectedEvent=arkship.860)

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
- **Not:** Fleet flag *"supress_nomad_border_notification"* is set
- **None of the following:**
  - **The source -> Space Owner:**
    - Is the same as The source's source -> Space Owner
- **The source's source -> Space Owner:**
  - **Not:** Is the same as The root scope -> The owner
  - **Any one of:**
    - Has Closed Borders: Root.Owner
    - **The root scope -> The owner:**
      - Has Truce: Prev
      - Country flag *"expelled_from\_"* is set
      - *@prev = true*
- **Any one of:**
  - Is Cloaked: **no**
  - **All of:**
    - Is Cloaked: **yes**
    - **The source -> Starbase:**
      - Has Cloaking Detection: at least root.trigger:has_cloaking_strength

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The root scope -> The owner:**
  - Remember this as target *"breaching_nomad"*
- **The source's source -> Space Owner:**
  - **If the following is true:**
    - **None of the following:**
      - Country flag *"arkship_breached_closed_borders_recently"* is set
      - *@event_target = true*
      - `breaching_nomad = true`
  - **Then do:**
    - Set country flag *"arkship_breached_closed_borders_recently"* (3 years)
    - **If the following is true:**
      - **None of the following:**
        - Country flag *"arkship_crossing_closed_borders"* is set
        - *@event_target = true*
        - `breaching_nomad = true`
    - **Then do:**
      - Set country flag *"arkship_crossing_closed_borders"*
      - *@event_target = true*
      - `breaching_nomad = true`
      - Trigger event [arkship.865](https://www.stnewhorizons.org/ai/events/arkship.865.md)
    - **Otherwise:**
      - **The owner:**
        - **Create Message:**
          - Type: MESSAGE ARKSHIP BREACHED BORDERS
          - Localization: We have sighted a nomadic empire in the \[FromFrom.GetName\] system. We are monitoring them.
          - `days = 5`
          - **Target:** from
    - Apply opinion modifier *"opinion_arkship_breaching_borders"* towards The root scope -> The owner
    - **If the following is true:**
      - **The root scope -> The owner:**
        - Has Truce: Prev
        - Country flag *"expelled_from\_"* is set
        - *@prev = true*
    - **Then do:**
      - Apply opinion modifier *"opinion_arkship_breaching_borders"* towards The root scope -> The owner

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_crossing_border`

## Triggers (1)

Events this event fires:

- [Nomadic Empire Sighted](https://www.stnewhorizons.org/ai/events/arkship.865.md) (`arkship.865`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`arkship.860`](https://www.stnewhorizons.org/ai/events/arkship.860.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`arkship.860`](https://www.stnewhorizons.org/ai/events/arkship.860.md) <- **this event**
- depth 1: [Nomadic Empire Sighted](https://www.stnewhorizons.org/ai/events/arkship.865.md) (`arkship.865`)

## Flags set by this event

`arkship_breached_closed_borders_recently`, `arkship_crossing_closed_borders`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
