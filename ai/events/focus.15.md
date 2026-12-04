# focus.15

- **Type:** Event
- **ID:** `focus.15`
- **Listed in:** [Events > focus](https://www.stnewhorizons.org/ai/events/groups/focus.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.15](https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.15)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `focus` (faction: generic, category: misc, 45 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `focus_events_1.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Ship size is **Patrol Frigate**
    - **The owner:**
      - **Not:** Has civic **Beastmasters**
  - **All of:**
    - Ship size is **Space Amoeba**
    - **The owner:**
      - Has civic **Beastmasters**
- The owner exists
- **The owner:**
  - Country type is **Fail text**
  - Set variable *"focus_built_corvettes"* = \[object Object\]

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
owner = {
    is_country_type = default
    check_variable = {
        which = focus_built_corvettes
        value < 5
    }
}
```

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set variable *"focus_built_corvettes"* = 1

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
