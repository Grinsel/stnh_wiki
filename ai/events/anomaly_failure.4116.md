# Special Project Failed

- **Type:** Event
- **ID:** `anomaly_failure.4116`
- **Listed in:** [Events > anomaly_failure](https://www.stnewhorizons.org/ai/events/groups/anomaly-failure.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly_failure&selectedEvent=anomaly_failure.4116](https://www.stnewhorizons.org/events.html?namespace=anomaly_failure&selectedEvent=anomaly_failure.4116)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly_failure` (faction: generic, category: anomaly, 13 events)
- **Title:** Special Project Failed (text key `PROJECT_FAILURE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `failures.txt`

## Description

A last transmission has been received from the monster-infested ship. It tells us that the beast succeeded in getting through to the crew's hiding place.

The horrid encounter was far too graphic to describe. There were no survivors.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - **The fleet:**
    - **Kill leader:**
      - Class: Scientist
      - Show Notification: **no**
    - Destroy Fleet: This

## Options (1)

1. We failed them...

## Option 1 of 1: We failed them...

Button text key: `anomaly_failure.4116.a`

**Tooltip:** *The Science Ship is destroyed.* (key `anomaly_failure.4116.a.tooltip`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
