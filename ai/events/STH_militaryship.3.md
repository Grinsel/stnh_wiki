# Criminal faction defeated

- **Type:** Event
- **ID:** `STH_militaryship.3`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.3](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Criminal faction defeated (text key `STH_militaryship.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_phaser_rifle` ([image](https://www.stnewhorizons.org/pictures/Phaser_Rifle.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

There is a reason why \[sth_crime_figher_leader.GetName\] is one of the best in the business, they were successfully able to infiltrate and arrest the head of the local crime faction and deal the criminal underworld a massive defeat. The planet and its citizens can consider themselves much safer tonight.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_militaryship.3.testing"*
- **Random Controlled Planet:**
  - **Where:**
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

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_militaryship.3.a`

### Effects

- **Very Small Scaling Research Reward:**
  - Research Type: Engineering Research
- **Target "sth crime figher leader":**
  - +1000 Add Experience
  - Remove leader flag *"sth_crime_figher"*

## Triggered By (2)

Events that fire this event:

- [`STH_militaryship.2`](https://www.stnewhorizons.org/ai/events/STH_militaryship.2.md) - via its own effects (not a specific option)
- [`STH_militaryship.6`](https://www.stnewhorizons.org/ai/events/STH_militaryship.6.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_militaryship.2`](https://www.stnewhorizons.org/ai/events/STH_militaryship.2.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_militaryship.2`](https://www.stnewhorizons.org/ai/events/STH_militaryship.2.md)
- depth 1: [Criminal faction defeated](https://www.stnewhorizons.org/ai/events/STH_militaryship.3.md) (`STH_militaryship.3`) <- **this event**
- depth 1: [Criminal faction dealt a blow](https://www.stnewhorizons.org/ai/events/STH_militaryship.4.md) (`STH_militaryship.4`)
- depth 1: [Unable to defeat criminals](https://www.stnewhorizons.org/ai/events/STH_militaryship.5.md) (`STH_militaryship.5`)
- depth 2: [`STH_militaryship.6`](https://www.stnewhorizons.org/ai/events/STH_militaryship.6.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
