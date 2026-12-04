# STH_onaction.7001

- **Type:** Event
- **ID:** `STH_onaction.7001`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7001](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7001)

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

- Global flag *"stnh_combat_speed"* is set
- **Any one of:**
  - **All of:**
    - The source's source exists
    - **FromFrom:**
      - Fleet flag *"sth_combat_mods_dirty_fleet"* is set
  - **All of:**
    - The source (3rd level) exists
    - **FromFromFrom:**
      - Fleet flag *"sth_combat_mods_dirty_fleet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FromFrom:**
  - **Every Owned Ship:**
    - **Where:**
      - Is In Combat: **no**
      - The fleet exists
      - **The fleet:**
        - Is the same as The root scope -> The source's source
      - Has active modifier **STNH Combat Speed** OR Has active modifier **STNH Combat Speed** OR Has Combat Mod:
    - Stnh Remove Battle Entry Combat Ship Mods: **yes**
  - **If the following is true:**
    - **None of the following:**
      - **For any owned ship where:**
        - Has active modifier **STNH Combat Speed** OR Has active modifier **STNH Combat Speed** OR Has Combat Mod:
  - **Then do:**
    - Remove fleet flag *"sth_combat_mods_dirty_fleet"*
- **FromFromFrom:**
  - **Every Owned Ship:**
    - **Where:**
      - Is In Combat: **no**
      - The fleet exists
      - **The fleet:**
        - Is the same as The root scope -> The source (3rd level)
      - Has active modifier **STNH Combat Speed** OR Has active modifier **STNH Combat Speed** OR Has Combat Mod:
    - Stnh Remove Battle Entry Combat Ship Mods: **yes**
  - **If the following is true:**
    - **None of the following:**
      - **For any owned ship where:**
        - Has active modifier **STNH Combat Speed** OR Has active modifier **STNH Combat Speed** OR Has Combat Mod:
  - **Then do:**
    - Remove fleet flag *"sth_combat_mods_dirty_fleet"*
- **If the following is true:**
  - **None of the following:**
    - **For any owned fleet where:**
      - Fleet flag *"sth_combat_mods_dirty_fleet"* is set
- **Then do:**
  - Remove country flag *"sth_combat_mods_dirty"*
- **FROM:**
  - **If the following is true:**
    - **None of the following:**
      - **For any owned fleet where:**
        - Fleet flag *"sth_combat_mods_dirty_fleet"* is set
  - **Then do:**
    - Remove country flag *"sth_combat_mods_dirty"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`
- `on_fleet_destroyed_victim`
- `on_space_battle_lost`
- `on_space_battle_won`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
