# Crew Rescued from Planet

- **Type:** Event
- **ID:** `STH_war.12`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.12](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.12)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** Crew Rescued from Planet (text key `STH_war.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_escapePods` ([image](https://www.stnewhorizons.org/pictures/escapePods.webp))
- **Source file:** `STH_war_events.txt`

## Description

Our rescue fleet has successfully retrieved the crew from the planets surface however there are some in need of urgent medical attention. We must now return them to our medical facilities on \[Root.Capital.GetName\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - +250 Add Experience
  - Set leader flag *"sth_war_ship_rescue_leader"*
- **The fleet:**
  - **Set Timed Fleet Flag:**
    - Flag: Sth War Ship Rescued Crew
    - `days = 2500`

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **The owner:**
  - Set country flag *"sth_war_crashed_starship_rescue_inprogress"*

### Flags set

`sth_war_crashed_starship_rescue_inprogress`

## Flags set by this event

`sth_war_crashed_starship_rescue_inprogress`, `sth_war_ship_rescue_leader`, `sth_war_ship_rescued_crew`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
