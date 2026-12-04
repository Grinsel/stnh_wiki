# sth_pulse.300

- **Type:** Event
- **ID:** `sth_pulse.300`
- **Listed in:** [Events > sth_pulse](https://www.stnewhorizons.org/ai/events/groups/sth-pulse.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.300](https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.300)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_pulse` (faction: generic, category: misc, 37 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_pulse_events.txt`

## Trigger Conditions

The event can only fire if:

- Is a normal country
- Is AI-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Resource Income Compare:**
    - Resource: Food
    - Value: fewer than 0
  - **Resource Stockpile Compare:**
    - Resource: Food
    - Value: fewer than 1000
- **Then do:**
  - Huge Fixed Food Reward: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
