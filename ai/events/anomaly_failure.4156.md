# Special Project Failed

- **Type:** Event
- **ID:** `anomaly_failure.4156`
- **Listed in:** [Events > anomaly_failure](https://www.stnewhorizons.org/ai/events/groups/anomaly-failure.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly_failure&selectedEvent=anomaly_failure.4156](https://www.stnewhorizons.org/events.html?namespace=anomaly_failure&selectedEvent=anomaly_failure.4156)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly_failure` (faction: generic, category: anomaly, 13 events)
- **Title:** Special Project Failed (text key `PROJECT_FAILURE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:WarriorHomePlanet`
- **Picture:** `GFX_evt_society_research` ([image](https://www.stnewhorizons.org/pictures/society_research.webp))
- **Source file:** `failures.txt`

## Description

Fighting off the beasts around the underground vault on \[WarriorHomePlanet.GetName\] has caused the complex to collapse. We are unable to salvage anything of value from the debris.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Cryo Pod Planet
    - Remember this as target *"WarriorHomePlanet"*

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

### Effects

- ***Behind the scenes:***
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Cryo Pod Planet
    - Remove planet flag *"cryo_pod_planet"*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
