# focus.535

- **Type:** Event
- **ID:** `focus.535`
- **Listed in:** [Events > focus](https://www.stnewhorizons.org/ai/events/groups/focus.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.535](https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.535)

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

- **Not:** Country flag *"furnace_15"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set variable *"focus_goal_arc_furnace"* = FROMFROM.solar_system.value:num_arc_furnace_planets

## After Effects

Executed after the player has picked an option (whichever it is):

- **If the following is true:**
  - Set variable *"focus_goal_arc_furnace"* = \[object Object\]
- **Then do:**
  - Set country flag *"furnace_15"*

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
if = {
    limit = {
        check_variable = {
            which = focus_goal_arc_furnace
            value > 14
        }
    }
    set_country_flag = furnace_15
}
```

## Flags set by this event

`furnace_15`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
