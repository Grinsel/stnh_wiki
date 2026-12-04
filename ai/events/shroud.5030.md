# shroud.5030

- **Type:** Event
- **ID:** `shroud.5030`
- **Listed in:** [Events > shroud](https://www.stnewhorizons.org/ai/events/groups/shroud.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=shroud&selectedEvent=shroud.5030](https://www.stnewhorizons.org/events.html?namespace=shroud&selectedEvent=shroud.5030)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `shroud` (faction: generic, category: misc, 13 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `shroud_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Secret Societies Empire: **yes**
- ruler exists
- **Any one of:**
  - Has Election Type: Oligarchic
  - **Ruler:**
    - Num Candidate Supported: more than 0

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"right_choice_demand"* (3600 days)

## Flags set by this event

`right_choice_demand`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
