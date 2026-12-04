# focus.45

- **Type:** Event
- **ID:** `focus.45`
- **Listed in:** [Events > focus](https://www.stnewhorizons.org/ai/events/groups/focus.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.45](https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.45)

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
  - Country flag *"scientist_level_up"* is set
  - Country flag *"scientist_level_4"* is set
  - Country flag *"commander_level_up"* is set
  - Country flag *"commander_level_4"* is set
  - Country flag *"official_level_up"* is set
  - Country flag *"official_level_4"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Country flag *"scientist_level_up"* is set
  - **For any owned leader where:**
    - Leader Class: Scientist
    - Has Base Skill: more than 1
- **Then do:**
  - Set country flag *"scientist_level_up"*
- **If the following is true:**
  - **Not:** Country flag *"scientist_level_4"* is set
  - **For any owned leader where:**
    - Leader Class: Scientist
    - Has Base Skill: at least 4
- **Then do:**
  - Set country flag *"scientist_level_4"*
- **If the following is true:**
  - **Not:** Country flag *"commander_level_up"* is set
  - **For any owned leader where:**
    - Leader Class: Commander
    - Has Base Skill: more than 1
- **Then do:**
  - Set country flag *"commander_level_up"*
- **If the following is true:**
  - **Not:** Country flag *"commander_level_4"* is set
  - **For any owned leader where:**
    - Leader Class: Commander
    - Has Base Skill: at least 4
- **Then do:**
  - Set country flag *"commander_level_4"*
- **If the following is true:**
  - **Not:** Country flag *"official_level_up"* is set
  - **For any owned leader where:**
    - Leader Class: Official
    - Has Base Skill: more than 1
- **Then do:**
  - Set country flag *"official_level_up"*
- **If the following is true:**
  - **Not:** Country flag *"official_level_4"* is set
  - **For any owned leader where:**
    - Leader Class: Official
    - Has Base Skill: at least 4
- **Then do:**
  - Set country flag *"official_level_4"*

## Flags set by this event

`commander_level_4`, `commander_level_up`, `official_level_4`, `official_level_up`, `scientist_level_4`, `scientist_level_up`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
