# STH_borg.1021

- **Type:** Event
- **ID:** `STH_borg.1021`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.1021](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.1021)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"the_borg_collective"* is set
- Is AI-controlled OR Has active modifier **Borg Assimilation Escalation** OR Has active modifier **Borg Endgame Convergence**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove modifier **"Borg Assimilation Escalation"**
- Remove modifier **"Borg Endgame Convergence"**
- Remove modifier **"Borg Reconstitution Protocol"**
- **If the following is true:**
  - Is AI-controlled
  - Global flag *"sth_borg_cooldown_on"* is set
  - Is at peace
  - Country flag *"wg_borg_assimilation_cooldown"* is set OR Country flag *"borg_invasion_cooldown"* is set
- **Then do:**
  - Apply modifier **"Borg Reconstitution Protocol"** for -1 days
- **If the following is true:**
  - Is at war OR Country flag *"wg_borg_assimilation_cooldown"* is set OR Country flag *"borg_invasion_cooldown"* is set
- **Then do:**
  - Remove modifier **"Borg Assimilation Preparation"**
  - Remove country flag *"stnh_borg_campaign_preparation"*
- **If the following is true:**
  - Is AI-controlled
- **Then do:**
  - **If the following is true:**
    - End Game Years Passed: at least 1
  - **Then do:**
    - Apply modifier **"Borg Endgame Convergence"** for -1 days
    - **If the following is true:**
      - Is at peace
      - Country flag *"wg_borg_assimilation_cooldown"* is set
      - Used Naval Capacity Percent: at least 0.8
    - **Then do:**
      - Remove country flag *"wg_borg_assimilation_cooldown"*
  - **Otherwise, if:**
    - Mid Game Years Passed: at least 1
  - **Then do:**
    - Apply modifier **"Borg Assimilation Escalation"** for -1 days
    - **If the following is true:**
      - Is at peace
      - Country flag *"wg_borg_assimilation_cooldown"* is set
      - Used Naval Capacity Percent: at least 0.95
    - **Then do:**
      - Remove country flag *"wg_borg_assimilation_cooldown"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
