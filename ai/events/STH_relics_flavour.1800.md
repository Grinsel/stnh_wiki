# Temporal Encryption

- **Type:** Event
- **ID:** `STH_relics_flavour.1800`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.1800](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.1800)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Temporal Encryption (text key `STH_relics_flavour.1800.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

Further examination of the encrypted temporal data core recovered from the buried vessel that was not from our time has revealed some communications codes to hidden caches located around the galaxy with what appears to be stored vessels.

The frequencies continually cycle between known and unknown codes, and once one is used the others will become inoperable for a time.

## Options (1)

1. Summon vessel.

## Option 1 of 1: Summon vessel.

Button text key: `STH_relics_flavour.1800.a`

### Effects

- ***Behind the scenes:***
  - **Create a new fleet:**
    - Name: Ancient Battlecruiser
    - **Settings:**
      - Can Disband: **no**
      - Can Change Composition: **no**
      - Can Change Leader: **no**
      - Uses Naval Capacity: **no**
  - **The newly created fleet:**
    - Transfer ownership to: The root scope
    - **Create a new ship:**
      - Name:
      - Design: Promellian Battlecruiser
      - Prefix: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
