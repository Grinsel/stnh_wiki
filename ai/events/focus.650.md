# focus.650

- **Type:** Event
- **ID:** `focus.650`
- **Listed in:** [Events > focus](https://www.stnewhorizons.org/ai/events/groups/focus.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.650](https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.650)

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

- **Not:** Country flag *"fought_khan"* is set
- **Any one of:**
  - Country type is **Awakened Marauders**
  - **FROM:**
    - Country type is **Awakened Marauders**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"fought_khan"*
- **The source:**
  - Set country flag *"fought_khan"*

## Flags set by this event

`fought_khan`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
