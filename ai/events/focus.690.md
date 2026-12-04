# focus.690

- **Type:** Event
- **ID:** `focus.690`
- **Listed in:** [Events > focus](https://www.stnewhorizons.org/ai/events/groups/focus.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.690](https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.690)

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

- Set variable *"level_5_commander"* = \[object Object\]
- **The source:**
  - Leader Class: Commander
  - Has Base Skill: at least 5
  - **Not:** Leader flag *"commander_level_5"* is set

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
check_variable = {
    which = level_5_commander
    value < 3
}
```

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set leader flag *"commander_level_5"*
- Set variable *"level_5_commander"* = 1

## Flags set by this event

`commander_level_5`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
