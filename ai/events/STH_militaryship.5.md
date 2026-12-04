# Unable to defeat criminals

- **Type:** Event
- **ID:** `STH_militaryship.5`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.5](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Unable to defeat criminals (text key `STH_militaryship.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_phaser_rifle` ([image](https://www.stnewhorizons.org/pictures/Phaser_Rifle.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

\[Root.GetRulerName\], our efforts to tackle crime on \[selected_crime_planet.GetName\] has failed and worse still appears to have strengthened the criminal organisations hold over the planet. The Captain barely escaped with their life and could carry the psychological scars of this encounter for years to come.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_militaryship.5.testing"*
- **Random Controlled Planet:**
  - **Where:**
    - Has Carrier Flag: Criminal Underworld Ship Sent
  - Apply modifier **"Gang Wars"** for 500 days
  - Apply modifier **"Nervous"** for 500 days
  - ***Behind the scenes:***
    - Remove planet flag *"criminal_underworld_ship_sent"*
    - Remove planet flag *"selected_crime_planet"*

## Options (1)

1. Terrible news.

## Option 1 of 1: Terrible news.

Button text key: `STH_militaryship.5.a`

### Effects

- **Target "sth crime figher leader":**
  - -100 Add Experience
  - Remove leader flag *"sth_crime_figher"*
  - Gain trait: **Post-traumatic Stress**

## Triggered By (2)

Events that fire this event:

- [`STH_militaryship.2`](https://www.stnewhorizons.org/ai/events/STH_militaryship.2.md) - via its own effects (not a specific option)
- [`STH_militaryship.6`](https://www.stnewhorizons.org/ai/events/STH_militaryship.6.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_militaryship.2`](https://www.stnewhorizons.org/ai/events/STH_militaryship.2.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_militaryship.2`](https://www.stnewhorizons.org/ai/events/STH_militaryship.2.md)
- depth 1: [Criminal faction defeated](https://www.stnewhorizons.org/ai/events/STH_militaryship.3.md) (`STH_militaryship.3`)
- depth 1: [Criminal faction dealt a blow](https://www.stnewhorizons.org/ai/events/STH_militaryship.4.md) (`STH_militaryship.4`)
- depth 1: [Unable to defeat criminals](https://www.stnewhorizons.org/ai/events/STH_militaryship.5.md) (`STH_militaryship.5`) <- **this event**
- depth 2: [`STH_militaryship.6`](https://www.stnewhorizons.org/ai/events/STH_militaryship.6.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
