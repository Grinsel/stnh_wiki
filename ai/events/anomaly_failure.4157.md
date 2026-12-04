# Beneath the Battlefield

- **Type:** Event
- **ID:** `anomaly_failure.4157`
- **Listed in:** [Events > anomaly_failure](https://www.stnewhorizons.org/ai/events/groups/anomaly-failure.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly_failure&selectedEvent=anomaly_failure.4157](https://www.stnewhorizons.org/events.html?namespace=anomaly_failure&selectedEvent=anomaly_failure.4157)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly_failure` (faction: generic, category: anomaly, 13 events)
- **Title:** Beneath the Battlefield (text key `anomaly.4155.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_society_research` ([image](https://www.stnewhorizons.org/pictures/society_research.webp))
- **Source file:** `failures.txt`

## Description

Opening up the container we found on \[WarriorHomePlanet.GetName\] revealed it to hold samples of healthy crops, as well as instruments that would help it grow again in infertile conditions. We could reverse engineer this.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Cryo Pod Planet
    - Remember this as target *"WarriorHomePlanet"*
    - Remove planet flag *"cryo_pod_planet"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 6`
  - `min = 100`
  - `max = 500`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
