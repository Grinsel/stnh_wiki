# sth_pulse.500

- **Type:** Event
- **ID:** `sth_pulse.500`
- **Listed in:** [Events > sth_pulse](https://www.stnewhorizons.org/ai/events/groups/sth-pulse.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.500](https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.500)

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

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Is AI-controlled
  - Is Undine Empire: **no**
  - **None of the following:**
    - **Any Owned Starbase:**
      - Has Starbase Module: Shipyard OR Has Starbase Module: Gun Battery
- **Then do:**
  - **Random Owned Starbase:**
    - **Where:**
      - Has Starbase Size: at least starbase_starport
    - **Set starbase module:**
      - +1 Slot
      - Module: Shipyard
  - **Random Owned Starbase:**
    - **Where:**
      - Has Starbase Size: at least starbase_starhold
    - **Set starbase module:**
      - +2 Slot
      - Module: Gun Battery

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
