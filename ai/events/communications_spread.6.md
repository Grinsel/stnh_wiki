# communications_spread.6

- **Type:** Event
- **ID:** `communications_spread.6`
- **Listed in:** [Events > communications_spread](https://www.stnewhorizons.org/ai/events/groups/communications-spread.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=communications_spread&selectedEvent=communications_spread.6](https://www.stnewhorizons.org/events.html?namespace=communications_spread&selectedEvent=communications_spread.6)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `communications_spread` (faction: generic, category: misc, 3 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `communications_spread.txt`

## Trigger Conditions

The event can only fire if:

- Ship size is **Observation Station**
- The controller exists
- **The source:**
  - The owner exists
  - **The owner:**
    - Country type is **Primitive**
    - **Not:** Country flag *"was_enlightened"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source -> The owner:**
  - Remove Communications: Root.Controller
  - **Clear Relations:**
    - **Target:** root.controller
    - **Relations:**
      - is_under_societal_enlightenment
      - is_under_open_technological_enlightenment
      - is_under_stratified_technological_enlightenment
      - has_pre_ftl_trade

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_destroying_station`
- `on_losing_station_control`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
