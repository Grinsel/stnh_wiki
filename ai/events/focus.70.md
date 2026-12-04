# focus.70

- **Type:** Event
- **ID:** `focus.70`
- **Listed in:** [Events > focus](https://www.stnewhorizons.org/ai/events/groups/focus.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.70](https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.70)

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

- **Not:** Country flag *"research_option_added"* is set
- Days Passed: more than 1

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"research_option_added"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_research_option_added`

## Flags set by this event

`research_option_added`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
