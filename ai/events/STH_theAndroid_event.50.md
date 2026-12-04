# The Android

- **Type:** Event
- **ID:** `STH_theAndroid_event.50`
- **Listed in:** [Events > STH_theAndroid_event](https://www.stnewhorizons.org/ai/events/groups/sth-theandroid-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theAndroid_event&selectedEvent=STH_theAndroid_event.50](https://www.stnewhorizons.org/events.html?namespace=STH_theAndroid_event&selectedEvent=STH_theAndroid_event.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_theAndroid_event` (faction: generic, category: anomaly, 11 events)
- **Title:** The Android (text key `STH_theAndroid_event.32.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Location scope:** `Root.Capital_Scope`
- **Picture:** `sth_GFX_evt_theAndroid3` ([image](https://www.stnewhorizons.org/pictures/theAndroid3.webp))
- **Source file:** `STH_anomaly_theAndroid.txt`

## Description

One of our long-range probes has picked up a positronic signal coming from an uninhabited world. Positronic signals are most commonly associated with synthetic life. This could present an excellent scientific discovery. We should send a research team.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- Next Generation Era: **yes**
- **Not:** Country flag *"STH_theAndroid_started"* is set
- **Any Planet Within Border:**
  - Planet class is **Class D (Geomorteus)**
  - Is not a colony

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"STH_theAndroid_started"*
- **Random Planet Within Border:**
  - **Where:**
    - **The star system:**
      - **None of the following:**
        - **Any System Planet:**
          - Is the same as The root scope -> The capital planet
    - Is not a colony
    - Is Star: **no**
  - Remember this as target *"android_planet_backup"*
  - Set Carrier Flag: Android Planet Backup

## Options (2)

1. Send a team.
2. Ignore the readings.

## Option 1 of 2: Send a team.

Button text key: `STH_theAndroid_event.50.a`

### Effects

- **Enable special project:**
  - Name: Investigate Positronic Readings
  - Location: Event Target:Android Planet Backup
- Set global flag *"android_planet_backup"*

### Flags set

`android_planet_backup`

## Option 2 of 2: Ignore the readings.

Button text key: `STH_theAndroid_event.50.b`

### Effects

- Set global flag *"android_planet_backup"*

### Flags set

`android_planet_backup`

## Flags set by this event

`android_planet_backup`, `STH_theAndroid_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
