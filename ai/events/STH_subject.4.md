# STH_subject.4

- **Type:** Event
- **ID:** `STH_subject.4`
- **Listed in:** [Events > STH_subject](https://www.stnewhorizons.org/ai/events/groups/sth-subject.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_subject&selectedEvent=STH_subject.4](https://www.stnewhorizons.org/events.html?namespace=STH_subject&selectedEvent=STH_subject.4)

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

- **The source:**
  - Is a subject/vassal
  - The overlord exists
  - **The overlord:**
    - Is the same as The root scope

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **Set Subject Of:**
    - Who: None
  - **Every System Within Border:**
    - **Where:**
      - **The root scope:**
        - Has Claim: Prev
    - **Remove Claims:**
      - Who: Root

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_war_ended`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
