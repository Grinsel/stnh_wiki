# STH_onaction.7003

- **Type:** Event
- **ID:** `STH_onaction.7003`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7003](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7003)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_onaction_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_combat_mod_cleanup_cooldown"* is set
- Country flag *"sth_combat_mods_dirty"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_combat_mod_cleanup_cooldown"* (30 days)
- **For every owned fleet:**
  - **Where:**
    - Fleet flag *"sth_combat_mods_dirty_fleet"* is set
  - **Every Owned Ship:**
    - **Where:**
      - Is In Combat: **no**
      - Has active modifier **STNH Combat Speed** OR Has active modifier **STNH Combat Speed** OR Has Combat Mod:
    - Stnh Remove Battle Entry Combat Ship Mods: **yes**
  - **If the following is true:**
    - **None of the following:**
      - **For any owned ship where:**
        - Has active modifier **STNH Combat Speed** OR Has active modifier **STNH Combat Speed** OR Has Combat Mod:
  - **Then do:**
    - Remove fleet flag *"sth_combat_mods_dirty_fleet"*
- **If the following is true:**
  - **For any owned fleet where:**
    - Fleet flag *"sth_combat_mods_dirty_fleet"* is set
- **Then do:**
  - **If the following is true:**
    - **Not:** Country flag *"sth_combat_mods_dirty"* is set
  - **Then do:**
    - Set country flag *"sth_combat_mods_dirty"*
- **Otherwise:**
  - **If the following is true:**
    - Country flag *"sth_combat_mods_dirty"* is set
  - **Then do:**
    - Remove country flag *"sth_combat_mods_dirty"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_monthly_pulse_country`

## Flags set by this event

`sth_combat_mod_cleanup_cooldown`, `sth_combat_mods_dirty`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
