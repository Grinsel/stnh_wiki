# focus.695

- **Type:** Event
- **ID:** `focus.695`
- **Listed in:** [Events > focus](https://www.stnewhorizons.org/ai/events/groups/focus.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.695](https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.695)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `focus` (faction: generic, category: misc, 45 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `focus_events_1.txt`

## Trigger Conditions

The event can only fire if:

- Set variable *"level_5_official"* = \[object Object\]
- **The source:**
  - Leader Class: Official
  - Has Base Skill: at least 5
  - **Not:** Leader flag *"official_level_5"* is set

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
check_variable = {
    which = level_5_official
    value < 3
}
```

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set leader flag *"official_level_5"*
- Set variable *"level_5_official"* = 1

## Flags set by this event

`official_level_5`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
