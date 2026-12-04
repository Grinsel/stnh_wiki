# focus.80

- **Type:** Event
- **ID:** `focus.80`
- **Listed in:** [Events > focus](https://www.stnewhorizons.org/ai/events/groups/focus.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.80](https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.80)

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

- Country type is **Fail text**
- **Not:** Country flag *"research_income_1000"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Clear Variable: Focus Physics Research
- Clear Variable: Focus Society Research
- Clear Variable: Focus Engineering Research
- **Export Resource Income To Variable:**
  - Resource: Physics Research
  - Variable: Focus Physics Research
- **Export Resource Income To Variable:**
  - Resource: Society Research
  - Variable: Focus Society Research
- **Export Resource Income To Variable:**
  - Resource: Engineering Research
  - Variable: Focus Engineering Research
- **If the following is true:**
  - **Check Variable Arithmetic:**
    - Which: Focus Physics Research
    - Add: Focus Society Research
    - Add: Focus Engineering Research
    - Value: at least 1000
- **Then do:**
  - Set country flag *"research_income_1000"*

## Flags set by this event

`research_income_1000`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
