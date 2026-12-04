# STH_hero_leader.2

- **Type:** Event
- **ID:** `STH_hero_leader.2`
- **Listed in:** [Events > STH_hero_leader](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.2](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader` (faction: generic, category: misc, 42 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_hero_leader_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Humanoid**
- **Then do:**
  - Set country flag *"sth_hero_has_fed_pops"*
- **Otherwise:**
  - Remove country flag *"sth_hero_has_fed_pops"*
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Humanoid**
- **Then do:**
  - Set country flag *"sth_hero_has_vul_pops"*
- **Otherwise:**
  - Remove country flag *"sth_hero_has_vul_pops"*
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Humanoid**
- **Then do:**
  - Set country flag *"sth_hero_has_tri_pops"*
- **Otherwise:**
  - Remove country flag *"sth_hero_has_tri_pops"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_game_start_country`
- `on_yearly_pulse_country`

## Flags set by this event

`sth_hero_has_fed_pops`, `sth_hero_has_tri_pops`, `sth_hero_has_vul_pops`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
