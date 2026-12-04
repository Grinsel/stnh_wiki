# STH_war.550

- **Type:** Event
- **ID:** `STH_war.550`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.550](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.550)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_war_events.txt`

## Trigger Conditions

The event can only fire if:

- Global flag *"sth_borg_cooldown_on"* is set
- Country flag *"the_borg_collective"* is set
- Is AI-controlled
- **None of these:**
  - Global flag *"borg_ai_war_check_off"* is set
  - Country flag *"wg_borg_assimilation_cooldown"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove modifier **"Borg Reconstitution Protocol"**
- Remove modifier **"Borg Assimilation Preparation"**
- Remove country flag *"stnh_borg_campaign_preparation"*
- **If the following is true:**
  - Is Tng Era: **no**
  - Years passed: at most 50
- **Then do:**
  - Set country flag *"wg_borg_assimilation_cooldown"* (15 years)
- **Otherwise, if:**
  - Is Tng Era: **no**
  - Years passed: more than 51
  - Years passed: at most 150
- **Then do:**
  - Set country flag *"wg_borg_assimilation_cooldown"* (10 years)
- **Otherwise, if:**
  - Is Tng Era: **no**
  - Years passed: more than 151
  - Years passed: at most 220
- **Then do:**
  - Set country flag *"wg_borg_assimilation_cooldown"* (4 years)
- **Otherwise, if:**
  - Is Tng Era: **no**
  - Years passed: at least 221
- **Then do:**
  - Set country flag *"wg_borg_assimilation_cooldown"* (2 years)
- **Otherwise, if:**
  - Is Tng Era: **yes**
  - Years passed: at most 10
- **Then do:**
  - Set country flag *"wg_borg_assimilation_cooldown"* (15 years)
- **Otherwise, if:**
  - Is Tng Era: **yes**
  - Years passed: more than 11
  - Years passed: at most 25
- **Then do:**
  - Set country flag *"wg_borg_assimilation_cooldown"* (8 years)
- **Otherwise, if:**
  - Is Tng Era: **yes**
  - Years passed: more than 26
  - Years passed: at most 55
- **Then do:**
  - Set country flag *"wg_borg_assimilation_cooldown"* (3 years)
- **Otherwise, if:**
  - Is Tng Era: **yes**
  - Years passed: at least 55
- **Then do:**
  - Set country flag *"wg_borg_assimilation_cooldown"* (2 years)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_war_beginning`

## Flags set by this event

`wg_borg_assimilation_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
