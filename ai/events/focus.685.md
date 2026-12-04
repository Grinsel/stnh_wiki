# focus.685

- **Type:** Event
- **ID:** `focus.685`
- **Listed in:** [Events > focus](https://www.stnewhorizons.org/ai/events/groups/focus.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.685](https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.685)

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

- Set variable *"level_5_scientist"* = \[object Object\]
- **The source:**
  - Leader Class: Scientist
  - Has Base Skill: at least 5
  - **Not:** Leader flag *"scientists_level_5"* is set

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
check_variable = {
    which = level_5_scientist
    value < 3
}
```

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set leader flag *"scientists_level_5"*
- Set variable *"level_5_scientist"* = 1

## Flags set by this event

`scientists_level_5`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
