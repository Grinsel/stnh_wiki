# Criminal faction defeated

- **Type:** Event
- **ID:** `STH_militaryship.9`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.9](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.9)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Criminal faction defeated (text key `STH_militaryship.9.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_phaser_rifle` ([image](https://www.stnewhorizons.org/pictures/Phaser_Rifle.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

Our forces performed a precision strike against the criminal gangs leadership, successfully eliminating the top criminal bosses and dealing the crime factions a massive defeat. The planet and its citizens can consider themselves much safer tonight.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_militaryship.3.testing"*
- **Random Controlled Planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Criminal Underworld Ship Sent
  - Remove modifier **"Criminal Underworld"**
  - Close Branch Office: **yes**
  - Apply modifier **"Internal Security Assist"** for 1000 days
  - Apply modifier **"Crime Boss Arrested"** for 1000 days
  - ***Behind the scenes:***
    - Remove planet flag *"criminal_underworld_ship_sent"*
    - Remove planet flag *"selected_crime_planet"*
    - Set Carrier Flag: Criminal Underworld Cleared

## Options (1)

1. Well done.

## Option 1 of 1: Well done.

Button text key: `STH_militaryship.9.a`

### Effects

- Gain Energy Credits +2000, Alloys +500
- **Target "sth crime figher leader":**
  - +2000 Add Experience
  - Remove leader flag *"sth_crime_figher"*
  - Gain trait: **Invader**

## Triggered By (1)

Events that fire this event:

- [`STH_militaryship.7`](https://www.stnewhorizons.org/ai/events/STH_militaryship.7.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_militaryship.7`](https://www.stnewhorizons.org/ai/events/STH_militaryship.7.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_militaryship.7`](https://www.stnewhorizons.org/ai/events/STH_militaryship.7.md)
- depth 1: [Army causes a mess on \[selected_crime_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_militaryship.8.md) (`STH_militaryship.8`)
- depth 1: [Criminal faction defeated](https://www.stnewhorizons.org/ai/events/STH_militaryship.9.md) (`STH_militaryship.9`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
