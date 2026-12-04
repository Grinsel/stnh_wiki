# Planet under siege

- **Type:** Event
- **ID:** `STH_andromeda.1`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** Planet under siege (text key `STH_andromeda.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_andromeda` ([image](https://www.stnewhorizons.org/pictures/andromeda.webp))
- **Source file:** `STH_andromedan_events.txt`

## Description

Reports are coming in from the planet \[andromeda_pre_planet_1.GetName\] they are under attack and taking heavy damage from an unknown assailant with powerful weaponary. They request aid from \[root.GetName\] as soon as possible.

## Trigger Conditions

The event can only fire if:

- Is Major Country: **yes**
- Is not an Assimilator
- Is Undine Empire: **no**
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 260
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 109
- Is player-controlled
- Are Crisis Allowed: **yes**
- Are Story Events Allowed: **yes**
- Is Multiplayer: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"andromeda_crisis_country"*
- Remember this globally as target *"andromeda_crisis_country"*
- Set STH Andromeda Stage 1: **yes**
- Set global flag *"andromeda_invasion_started"*
- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
    - Is a colony
  - Remember this as target *"andromeda_pre_planet_1"*
  - **The planet:**
    - Set Carrier Flag: Andromeda Pre Planet 1
  - +0.25 Add Planet Devastation
  - Apply modifier **"This Planet Burns"** for 600 days

## Options (1)

1. Send the Fleet.

## Option 1 of 1: Send the Fleet.

Button text key: `STH_andromeda.1.a`

### Effects

- **Enable special project:**
  - Name: Investigate planet under siege
  - Location: Event Target:Andromeda Pre Planet 1

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

## Flags set by this event

`andromeda_crisis_country`, `andromeda_invasion_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
