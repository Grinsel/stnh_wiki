# focus.515

- **Type:** Event
- **ID:** `focus.515`
- **Listed in:** [Events > focus](https://www.stnewhorizons.org/ai/events/groups/focus.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.515](https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.515)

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

- **Not:** Country flag *"has_non_aggression_pact"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"has_non_aggression_pact"*
- **The source:**
  - Set country flag *"has_non_aggression_pact"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_sign_non_aggression_pact`

## Flags set by this event

`has_non_aggression_pact`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
