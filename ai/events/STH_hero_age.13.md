# STH_hero_age.13

- **Type:** Event
- **ID:** `STH_hero_age.13`
- **Listed in:** [Events > STH_hero_age](https://www.stnewhorizons.org/ai/events/groups/sth-hero-age.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_age&selectedEvent=STH_hero_age.13](https://www.stnewhorizons.org/events.html?namespace=STH_hero_age&selectedEvent=STH_hero_age.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_age` (faction: generic, category: misc, 38 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_hero_leader_age_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Is Any Starfleet Empire: OR Country flag *"terran_empire"* is set
- **For any owned leader where:**
  - Leader flag *"benjaminsisko"* is set
  - Has Total Skill: at least 4

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"benjaminsisko"* is set
  - **If the following is true:**
    - Has Total Skill: at least 7
    - **None of these:**
      - Has trait **Fleet Admiral**
      - Has trait **Rear Admiral**
  - **Then do:**
    - Gain trait: **Rear Admiral**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
