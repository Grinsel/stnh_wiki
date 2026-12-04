# focus.605

- **Type:** Event
- **ID:** `focus.605`
- **Listed in:** [Events > focus](https://www.stnewhorizons.org/ai/events/groups/focus.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.605](https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.605)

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

- Ship size is **Light Defense Satellite**
- **The owner:**
  - Set variable *"focus_built_platforms"* = \[object Object\]

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
owner = {
    check_variable = {
        which = focus_built_platforms
        value < 3
    }
}
```

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set variable *"focus_built_platforms"* = 1

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
