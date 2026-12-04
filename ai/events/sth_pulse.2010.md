# sth_pulse.2010

- **Type:** Event
- **ID:** `sth_pulse.2010`
- **Listed in:** [Events > sth_pulse](https://www.stnewhorizons.org/ai/events/groups/sth-pulse.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.2010](https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.2010)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_pulse` (faction: generic, category: misc, 37 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_pulse_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Multiplayer: **no**
- Is player-controlled
- Global flag *"sth_survey_slowdown_on"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - Remove modifier **"Realistic Expansion"**
  - Remove modifier **"Realistic Expansion I"**
  - Remove modifier **"Realistic Expansion II"**
  - Remove modifier **"Realistic Expansion III"**
  - Remove modifier **"Realistic Expansion IV"**
  - **If the following is true:**
    - Is player-controlled OR Is Expansion Level 1: OR Is Sth Fallen Empire:
  - **Then do:**
    - Apply modifier **"Realistic Expansion"** for -1 days
  - **If the following is true:**
    - **Not:** Has active modifier **Realistic Expansion**
    - Is AI-controlled
    - Is Expansion Level 1: **yes**
  - **Then do:**
    - Apply modifier **"Realistic Expansion"** for -1 days
  - **If the following is true:**
    - Is AI-controlled
    - Is Expansion Level 2: **yes**
  - **Then do:**
    - Apply modifier **"Realistic Expansion I"** for -1 days
  - **If the following is true:**
    - Is AI-controlled
    - Is Expansion Level 3: **yes**
  - **Then do:**
    - Apply modifier **"Realistic Expansion II"** for -1 days
  - **If the following is true:**
    - Is AI-controlled
    - Is Expansion Level 4: **yes**
  - **Then do:**
    - Apply modifier **"Realistic Expansion III"** for -1 days
  - **If the following is true:**
    - Is AI-controlled
    - Is Expansion Level 1: **no**
    - Is Expansion Level 2: **no**
    - Is Expansion Level 3: **no**
    - Is Expansion Level 4: **no**
    - Is Sth Fallen Empire: **no**
  - **Then do:**
    - Apply modifier **"Realistic Expansion III"** for -1 days
  - **If the following is true:**
    - Is AI-controlled
    - Is Expansion Level 5: **yes**
  - **Then do:**
    - Apply modifier **"Realistic Expansion IV"** for -1 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
