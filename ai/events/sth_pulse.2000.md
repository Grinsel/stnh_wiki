# sth_pulse.2000

- **Type:** Event
- **ID:** `sth_pulse.2000`
- **Listed in:** [Events > sth_pulse](https://www.stnewhorizons.org/ai/events/groups/sth-pulse.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.2000](https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.2000)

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

- Global flag *"sth_tech_slowdown_on"* is set
- **Not:** Global flag *"sth_pulse_2000_batch_lock"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"sth_pulse_2000_batch_lock"* (30 days)
- **Every Playable Country:**
  - **Where:**
    - Global flag *"sth_tech_slowdown_on"* is set
  - **If the following is true:**
    - Enterprise Era: OR Franklin Era:
  - **Then do:**
    - **If the following is true:**
      - **Any one of:**
        - **Not:** Has active modifier **STNH Game Modifier**
        - Has active modifier **STNH Game Modifier**
        - Has active modifier **STNH Game Modifier**
        - Has active modifier **STNH Game Modifier**
        - Has active modifier **STNH Game Modifier**
    - **Then do:**
      - Remove modifier **"STNH Game Modifier"**
      - Remove modifier **"STNH Game Modifier"**
      - Remove modifier **"STNH Game Modifier"**
      - Remove modifier **"STNH Game Modifier"**
      - Remove modifier **"STNH Game Modifier"**
      - Apply modifier **"STNH Game Modifier"**
  - **Otherwise, if:**
    - Kelvin Era: OR Discovery Era:
  - **Then do:**
    - **If the following is true:**
      - **Any one of:**
        - **Not:** Has active modifier **STNH Game Modifier**
        - Has active modifier **STNH Game Modifier**
        - Has active modifier **STNH Game Modifier**
        - Has active modifier **STNH Game Modifier**
        - Has active modifier **STNH Game Modifier**
    - **Then do:**
      - Remove modifier **"STNH Game Modifier"**
      - Remove modifier **"STNH Game Modifier"**
      - Remove modifier **"STNH Game Modifier"**
      - Remove modifier **"STNH Game Modifier"**
      - Remove modifier **"STNH Game Modifier"**
      - Apply modifier **"STNH Game Modifier"**
  - **Otherwise, if:**
    - Original Series Era: **yes**
  - **Then do:**
    - **If the following is true:**
      - **Any one of:**
        - **Not:** Has active modifier **STNH Game Modifier**
        - Has active modifier **STNH Game Modifier**
        - Has active modifier **STNH Game Modifier**
        - Has active modifier **STNH Game Modifier**
        - Has active modifier **STNH Game Modifier**
    - **Then do:**
      - Remove modifier **"STNH Game Modifier"**
      - Remove modifier **"STNH Game Modifier"**
      - Remove modifier **"STNH Game Modifier"**
      - Remove modifier **"STNH Game Modifier"**
      - Remove modifier **"STNH Game Modifier"**
      - Apply modifier **"STNH Game Modifier"**
  - **Otherwise, if:**
    - **Any one of:**
      - Wrath Of Khan Era: **yes**
      - **All of:**
        - Is Tng Era: **yes**
        - Years passed: at most 51
  - **Then do:**
    - **If the following is true:**
      - **Any one of:**
        - **Not:** Has active modifier **STNH Game Modifier**
        - Has active modifier **STNH Game Modifier**
        - Has active modifier **STNH Game Modifier**
        - Has active modifier **STNH Game Modifier**
        - Has active modifier **STNH Game Modifier**
    - **Then do:**
      - Remove modifier **"STNH Game Modifier"**
      - Remove modifier **"STNH Game Modifier"**
      - Remove modifier **"STNH Game Modifier"**
      - Remove modifier **"STNH Game Modifier"**
      - Remove modifier **"STNH Game Modifier"**
      - Apply modifier **"STNH Game Modifier"**
  - **Otherwise, if:**
    - Next Generation Era: **yes**
  - **Then do:**
    - **If the following is true:**
      - **Any one of:**
        - **Not:** Has active modifier **STNH Game Modifier**
        - Has active modifier **STNH Game Modifier**
        - Has active modifier **STNH Game Modifier**
        - Has active modifier **STNH Game Modifier**
        - Has active modifier **STNH Game Modifier**
    - **Then do:**
      - Remove modifier **"STNH Game Modifier"**
      - Remove modifier **"STNH Game Modifier"**
      - Remove modifier **"STNH Game Modifier"**
      - Remove modifier **"STNH Game Modifier"**
      - Remove modifier **"STNH Game Modifier"**
      - Apply modifier **"STNH Game Modifier"**
  - **Otherwise:**
    - **If the following is true:**
      - Has active modifier **STNH Game Modifier** OR Has active modifier **STNH Game Modifier** OR Has active modifier **STNH Game Modifier** OR Has active modifier **STNH Game Modifier** OR Has active modifier **STNH Game Modifier**
    - **Then do:**
      - Remove modifier **"STNH Game Modifier"**
      - Remove modifier **"STNH Game Modifier"**
      - Remove modifier **"STNH Game Modifier"**
      - Remove modifier **"STNH Game Modifier"**
      - Remove modifier **"STNH Game Modifier"**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Flags set by this event

`sth_pulse_2000_batch_lock`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
