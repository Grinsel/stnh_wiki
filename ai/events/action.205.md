# action.205

- **Type:** Event
- **ID:** `action.205`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.205](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.205)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `on_action_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"asked_to_leave_hegemony"* (3600 days)
- Apply opinion modifier *"opinion_denied_to_leave_hegemony"* towards The source
- **The source:**
  - Apply opinion modifier *"opinion_wanted_to_leave_hegemony"* towards The root scope

## Flags set by this event

`asked_to_leave_hegemony`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
