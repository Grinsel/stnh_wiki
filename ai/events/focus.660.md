# focus.660

- **Type:** Event
- **ID:** `focus.660`
- **Listed in:** [Events > focus](https://www.stnewhorizons.org/ai/events/groups/focus.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.660](https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.660)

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

- **None of the following:**
  - **The source:**
    - Country flag *"defeated_fallen_empire"* is set
- Country type is **Unaffected Race** OR Country flag *"stnh_sleeping_giant"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set country flag *"defeated_fallen_empire"*

## Flags set by this event

`defeated_fallen_empire`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
