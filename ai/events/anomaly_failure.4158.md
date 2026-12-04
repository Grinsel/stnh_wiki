# Special Project Failed

- **Type:** Event
- **ID:** `anomaly_failure.4158`
- **Listed in:** [Events > anomaly_failure](https://www.stnewhorizons.org/ai/events/groups/anomaly-failure.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly_failure&selectedEvent=anomaly_failure.4158](https://www.stnewhorizons.org/events.html?namespace=anomaly_failure&selectedEvent=anomaly_failure.4158)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly_failure` (faction: generic, category: anomaly, 13 events)
- **Title:** Special Project Failed (text key `PROJECT_FAILURE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_society_research` ([image](https://www.stnewhorizons.org/pictures/society_research.webp))
- **Source file:** `failures.txt`

## Description

After opening the container we found on \[WarriorHomePlanet.GetName\] we were shocked to realize that it was a dispenser for a biological weapon!

The bio-weapon was made to target fertility functions and quickly spreads. It is however not entirely compatible with our DNA, and will not cause us to diminish in numbers.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Apply modifier **"Fertility Inhibiting Bio-Weapon"** for 3600 days
- ***Behind the scenes:***
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Cryo Pod Planet
    - Remember this as target *"WarriorHomePlanet"*

## Options (1)

1. Curses!

## Option 1 of 1: Curses!

Button text key: `CURSES`

**Tooltip:** *Your Empire gains the Fertility Inhibiting Bio-Weapon modifier.* (key `anomaly_failure.4158.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Cryo Pod Planet
    - Remove planet flag *"cryo_pod_planet"*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
