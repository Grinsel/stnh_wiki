# Miracle Worker

- **Type:** Event
- **ID:** `STH_militaryship.25`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.25](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.25)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Miracle Worker (text key `STH_militaryship.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_spaceBackground` ([image](https://www.stnewhorizons.org/pictures/spaceBackground.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

Once again our engineers have worked miracles and proved their undoubted worth to us, managing to render aid and repair ahead of schedule!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - **The leader:**
    - **Set Timed Leader Flag:**
      - Flag: Sth Hero Engineer On Mission
      - `days = 60`

## Options (1)

1. Well done.

## Option 1 of 1: Well done.

Button text key: `STH_militaryship.25.a`

### Effects

- **The owner:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"sth_hero_engineer_on_mission"* is set
    - +300 Add Experience

## Flags set by this event

`sth_hero_engineer_on_mission`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
