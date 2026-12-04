# sth_pulse.371

- **Type:** Event
- **ID:** `sth_pulse.371`
- **Listed in:** [Events > sth_pulse](https://www.stnewhorizons.org/ai/events/groups/sth-pulse.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.371](https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.371)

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
- Is not an Assimilator
- Is Infester: **no**
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: at least 100
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: at least 60
- Global flag *"stnh_population_count_control_flag"* is set
- **If the following is true:**
  - **Not:** Global flag *"stnh_all_empires_slowdown"* is set
- **Then do:**
  - Is AI-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every owned planet:**
  - **Where:**
    - Is a colony
    - Is Under Colonization: **no**
    - Pops on planet: more than 1100
    - **Not:** Has active modifier **Growth Encouraged**
  - Remove modifier **"STNH Pop Slowdown Mode"**
  - Apply modifier **"STNH Pop Slowdown Mode"** for 350 days, mult: trigger:pop_amount

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
