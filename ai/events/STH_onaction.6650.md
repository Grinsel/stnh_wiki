# STH_onaction.6650

- **Type:** Event
- **ID:** `STH_onaction.6650`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.6650](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.6650)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_onaction_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Tng Era: **no**
- Years passed: more than 190
- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every system:**
  - **Where:**
    - Star flag *"sth_primitive_avoid"* is set
    - Star flag *"baku_avoid"* is set
    - Star flag *"mutara"* is set
    - Star flag *"badlands"* is set
    - Has active modifier **Pre-Warp System**
    - Has active modifier **Briar Patch**
  - Remove modifier **"Pre-Warp System"**
  - Remove star flag *"baku_avoid"*
  - Remove star flag *"baku_avoid"*
  - Remove star flag *"mutara"*
- **Pick a random system:**
  - **Where:**
    - Star flag *"augment_system_event_spawn"* is set
  - Remove star flag *"event_sealed"*
  - Remove modifier **"Sealed System"**
- **Pick a random system:**
  - **Where:**
    - Star flag *"north_star_system"* is set
  - Remove star flag *"event_sealed"*
  - Remove modifier **"Sealed System"**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
