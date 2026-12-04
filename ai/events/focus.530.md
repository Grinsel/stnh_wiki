# focus.530

- **Type:** Event
- **ID:** `focus.530`
- **Listed in:** [Events > focus](https://www.stnewhorizons.org/ai/events/groups/focus.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.530](https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.530)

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

- **Not:** Country flag *"swarm_80"* is set
- **FROMFROM:**
  - **Any System Planet:**
    - Is Star: **yes**
    - Has Energy Credits: Amount: at least 80

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **ROOT:**
  - Set country flag *"swarm_80"*

## Flags set by this event

`swarm_80`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
