# STH_onaction.7002

- **Type:** Event
- **ID:** `STH_onaction.7002`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7002](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7002)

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

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FromFrom:**
  - **If the following is true:**
    - Is In Combat: **no**
    - Has active modifier **STNH Combat Speed** OR Has active modifier **STNH Combat Speed** OR Has Combat Mod:
  - **Then do:**
    - Stnh Remove Battle Entry Combat Ship Mods: **yes**
- **FromFromFrom:**
  - **If the following is true:**
    - Is In Combat: **no**
    - Has active modifier **STNH Combat Speed** OR Has active modifier **STNH Combat Speed** OR Has Combat Mod:
  - **Then do:**
    - Stnh Remove Battle Entry Combat Ship Mods: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_disengaged_perp`
- `on_ship_disengaged_victim`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
