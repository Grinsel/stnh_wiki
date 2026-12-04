# focus.35

- **Type:** Event
- **ID:** `focus.35`
- **Listed in:** [Events > focus](https://www.stnewhorizons.org/ai/events/groups/focus.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.35](https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.35)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `focus` (faction: generic, category: misc, 45 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `focus_events_1.txt`

## Trigger Conditions

The event can only fire if:

- The owner exists
- **The owner:**
  - **Not:** Country flag *"first_archaeology_site_finished"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"first_archaeology_site_finished"*

## Flags set by this event

`first_archaeology_site_finished`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
