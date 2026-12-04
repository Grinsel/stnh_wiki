# STH_performance.500

- **Type:** Event
- **ID:** `STH_performance.500`
- **Listed in:** [Events > STH_performance](https://www.stnewhorizons.org/ai/events/groups/sth-performance.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.500](https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.500)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_performance` (faction: generic, category: misc, 25 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_performance.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every owned leader:**
  - **Where:**
    - **Not:** Leader flag *"stnh_hero_leader"* is set
    - **Any one of:**
      - Has trait **Hero**
      - Has trait **Elite Admiral**
      - Has trait **Legendary Admiral**
      - Has trait **Assimilated**
      - Has trait **Heroic Engineer**
      - Has trait **Legendary Dahar Master**
      - Has trait **Medical Consultant**
      - Has trait **Chief Medical Officer**
      - Has trait **Diplomat III**
      - Has trait **Zhat Vash Operative**
      - Has trait **Tal Shiar Operative**
      - Has trait **Obsidian Order Operative**
      - Has trait **Trill Symbiont**
      - Has trait **32nd Century Officer**
      - Has trait **Syndicate Associate**
      - Has trait **Syndicate Member**
      - Has trait **Syndicate Crime Lord**
      - Has trait **Dax Symbiont**
      - Has trait **Dax Symbiont**
      - Has trait **Dax Symbiont**
      - Has trait **Dax Symbiont**
      - Has trait **Dax Symbiont**
      - Has trait **Dax Symbiont**
      - Has trait **Dax Symbiont**
      - Has trait **Dax Symbiont**
      - Has trait **Dax Symbiont**
      - Leader flag *"marauder_merc_leader"* is set
      - Leader flag *"hired_admiral_merc_leader"* is set
  - Set leader flag *"stnh_hero_leader"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Flags set by this event

`stnh_hero_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
