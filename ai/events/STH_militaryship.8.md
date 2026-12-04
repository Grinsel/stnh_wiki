# Army causes a mess on \[selected_crime_planet.GetName\]

- **Type:** Event
- **ID:** `STH_militaryship.8`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.8](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Army causes a mess on \[selected_crime_planet.GetName\] (text key `STH_militaryship.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_buildingDestroyed` ([image](https://www.stnewhorizons.org/pictures/buildingDestroyed.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

As feared the army charged into the situation with little finesse and the criminal gangs were able to out-smart our general, the criminal masterminds behind the gangs were able to draw the confrontation out into the public, who were horrified to see all out warfare on their streets. Our troops were forced to retreat leaving the crime gang to continue unchecked.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_militaryship.8.testing"*
- **Random Controlled Planet:**
  - **Where:**
    - Has Carrier Flag: Criminal Underworld Ship Sent
  - Remove modifier **"Criminal Underworld"**
  - Apply modifier **"Happiness"** for 720 days
  - Apply modifier **"Military Action Concern"** for 500 days
  - ***Behind the scenes:***
    - Remove planet flag *"criminal_underworld_ship_sent"*
    - Remove planet flag *"selected_crime_planet"*

## Options (1)

1. Ths is a disaster.

## Option 1 of 1: Ths is a disaster.

Button text key: `STH_militaryship.8.a`

### Effects

- **Target "sth crime figher leader":**
  - Remove leader flag *"sth_crime_figher"*
- **Randomly choose one of:**
  - **50:**
    - **Target "sth crime figher leader":**
      - **Kill leader:**
        - Show Notification: **yes**
  - **50:**
    - **Target "sth crime figher leader":**
      - -100 Add Experience
      - Gain trait: **Maimed**

## Triggered By (1)

Events that fire this event:

- [`STH_militaryship.7`](https://www.stnewhorizons.org/ai/events/STH_militaryship.7.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_militaryship.7`](https://www.stnewhorizons.org/ai/events/STH_militaryship.7.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_militaryship.7`](https://www.stnewhorizons.org/ai/events/STH_militaryship.7.md)
- depth 1: [Army causes a mess on \[selected_crime_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_militaryship.8.md) (`STH_militaryship.8`) <- **this event**
- depth 1: [Criminal faction defeated](https://www.stnewhorizons.org/ai/events/STH_militaryship.9.md) (`STH_militaryship.9`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
