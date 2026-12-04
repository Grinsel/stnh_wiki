# sth_pulse.360

- **Type:** Event
- **ID:** `sth_pulse.360`
- **Listed in:** [Events > sth_pulse](https://www.stnewhorizons.org/ai/events/groups/sth-pulse.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.360](https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.360)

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

- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 170
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 55
- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every system:**
  - **Where:**
    - Star flag *"sth_primitive_avoid"* is set OR Has active modifier **Pre-Warp System**
  - Remove star flag *"sth_primitive_avoid"*
  - Remove modifier **"Pre-Warp System"**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
