# fedev.650

- **Type:** Event
- **ID:** `fedev.650`
- **Listed in:** [Events > fedev](https://www.stnewhorizons.org/ai/events/groups/fedev.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=fedev&selectedEvent=fedev.650](https://www.stnewhorizons.org/events.html?namespace=fedev&selectedEvent=fedev.650)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `fedev` (faction: generic, category: misc, 3 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `federations_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The federation:**
  - Set Federation Flag: Logistic Remodel Complete
  - Remove Federation Flag: Logistic Remodel Ongoing
  - **Every Member:**
    - Remove country flag *"is_trial_participant"*

## Flags set by this event

`logistic_remodel_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
