# Pop Converted on \[infested_planet.GetName\]

- **Type:** Event
- **ID:** `STH_undine_mechanics.2001`
- **Listed in:** [Events > STH_undine_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-undine-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_mechanics&selectedEvent=STH_undine_mechanics.2001](https://www.stnewhorizons.org/events.html?namespace=STH_undine_mechanics&selectedEvent=STH_undine_mechanics.2001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_mechanics` (faction: species_8472, category: misc, 14 events)
- **Title:** Pop Converted on \[infested_planet.GetName\] (text key `STH_undine_mechanics.2001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undineCells` ([image](https://www.stnewhorizons.org/pictures/undineCells.webp))
- **Source file:** `STH_undine_mechanics_events.txt`

## Description

The Undine infestation has spread and converted another part of the population on \[infested_planet.GetName\] after they were infected with the Undine infestation virus.

## Trigger Conditions

The event can only fire if:

- **Any Planet Within Border:**
  - Colony Age: more than 8
  - Has building **Biomatter Harvesting Centre**
  - **Num Assigned Jobs:**
    - Job: Undine Livestock
    - Value: at least 1

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has building **Biomatter Harvesting Centre**
  - Remember this as target *"infested_planet"*
  - **Random Owned Species:**
    - **Where:**
      - Species Can Be Infested: **yes**
    - Remember this as target *"infested_species"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
