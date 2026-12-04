# observation.3200

- **Type:** Event
- **ID:** `observation.3200`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.3200](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.3200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `observation_events.txt`

## Trigger Conditions

The event can only fire if:

- Country type is **Primitive**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Clear Relations:**
  - **Target:** from
  - **Relations:**
    - is_under_societal_enlightenment
    - is_under_open_technological_enlightenment
    - is_under_stratified_technological_enlightenment
    - has_pre_ftl_trade

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_country_attacked`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
