# focus.560

- **Type:** Event
- **ID:** `focus.560`
- **Listed in:** [Events > focus](https://www.stnewhorizons.org/ai/events/groups/focus.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.560](https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.560)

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

- **Not:** Country flag *"has_excellent_relations"* is set
- **Count Relation:**
  - **Where:**
    - **Opinion:**
      - Who: Root
      - Value: at least 200
  - Count: at least 10

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"has_excellent_relations"*

## Flags set by this event

`has_excellent_relations`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
