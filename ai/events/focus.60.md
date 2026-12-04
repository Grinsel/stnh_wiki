# focus.60

- **Type:** Event
- **ID:** `focus.60`
- **Listed in:** [Events > focus](https://www.stnewhorizons.org/ai/events/groups/focus.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.60](https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.60)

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

- **Not all of these:**
  - Country flag *"fallen_empire_debris_researched"* is set
  - Country flag *"crisis_debris_researched"* is set
- **The source's source:**
  - Is a Fallen Empire OR Is Crisis Faction:

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The source's source:**
    - Is a Fallen Empire
- **Then do:**
  - Set country flag *"fallen_empire_debris_researched"*
- **Otherwise, if:**
  - **The source's source:**
    - Is Crisis Faction: **yes**
- **Then do:**
  - Set country flag *"crisis_debris_researched"*

## Flags set by this event

`crisis_debris_researched`, `fallen_empire_debris_researched`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
