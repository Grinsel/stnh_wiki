# STH_subject.3

- **Type:** Event
- **ID:** `STH_subject.3`
- **Listed in:** [Events > STH_subject](https://www.stnewhorizons.org/ai/events/groups/sth-subject.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_subject&selectedEvent=STH_subject.3](https://www.stnewhorizons.org/events.html?namespace=STH_subject&selectedEvent=STH_subject.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_subject` (faction: generic, category: misc, 4 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_subject_events.txt`

## Trigger Conditions

The event can only fire if:

- Is a subject/vassal
- The overlord exists
- **The overlord:**
  - Is the same as The source

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Set Subject Of:**
  - Who: None
- **Every System Within Border:**
  - **Where:**
    - **The source:**
      - Has Claim: Prev
  - **Remove Claims:**
    - Who: From

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_war_won`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
