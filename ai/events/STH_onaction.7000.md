# STH_onaction.7000

- **Type:** Event
- **ID:** `STH_onaction.7000`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7000](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7000)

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
  - Stnh Combat Speed Country Valid: **yes**
  - **FROM:**
    - Stnh Combat Speed Country Valid: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Stnh Combat Speed Country Valid: **yes**
  - **Not:** Country flag *"sth_combat_mods_dirty"* is set
- **Then do:**
  - Set country flag *"sth_combat_mods_dirty"*
- **FROM:**
  - **If the following is true:**
    - Stnh Combat Speed Country Valid: **yes**
    - **Not:** Country flag *"sth_combat_mods_dirty"* is set
  - **Then do:**
    - Set country flag *"sth_combat_mods_dirty"*
- **If the following is true:**
  - **FromFrom:**
    - **The star system:**
      - Star flag *"hazard_system"* is set
- **Then do:**
  - **If the following is true:**
    - Stnh Combat Speed Country Valid: **yes**
    - The source's source exists
  - **Then do:**
    - **FromFrom:**
      - Sth Apply Battle Entry Combat Ship Mods Hazard: **yes**
  - **If the following is true:**
    - **FROM:**
      - Stnh Combat Speed Country Valid: **yes**
    - The source (3rd level) exists
  - **Then do:**
    - **FromFromFrom:**
      - Sth Apply Battle Entry Combat Ship Mods Hazard: **yes**
- **Otherwise:**
  - **If the following is true:**
    - Stnh Combat Speed Country Valid: **yes**
    - The source's source exists
  - **Then do:**
    - **FromFrom:**
      - Sth Apply Battle Entry Combat Ship Mods Normal: **yes**
  - **If the following is true:**
    - **FROM:**
      - Stnh Combat Speed Country Valid: **yes**
    - The source (3rd level) exists
  - **Then do:**
    - **FromFromFrom:**
      - Sth Apply Battle Entry Combat Ship Mods Normal: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_battle`

## Flags set by this event

`sth_combat_mods_dirty`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
