# focus.5

- **Type:** Event
- **ID:** `focus.5`
- **Listed in:** [Events > focus](https://www.stnewhorizons.org/ai/events/groups/focus.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.5](https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.5)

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

- Country type is **Fail text**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set variable *"focus_built_corvettes"* = 0
- Set variable *"focus_agendas_completed"* = 0
- Set variable *"focus_conquered_worlds"* = 0
- Set variable *"focus_terraformed_worlds"* = 0
- Set variable *"focus_built_platforms"* = 0
- Set variable *"focus_built_destroyers"* = 0
- Set variable *"focus_built_armies"* = 0
- Set variable *"level_5_scientist"* = 0
- Set variable *"level_5_commander"* = 0
- Set variable *"level_5_official"* = 0
- Set variable *"conquest_subjects"* = 0
- **If the following is true:**
  - Is a Megacorp
- **Then do:**
  - Set variable *"branch_offices_established"* = 0

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_game_start_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
