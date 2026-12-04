# Tin Man located!

- **Type:** Event
- **ID:** `STH_gomtuu.6`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.6](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gomtuu` (faction: generic, category: misc, 34 events)
- **Title:** Tin Man located! (text key `STH_gomtuu.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_gomtuu_events.txt`

## Description

Detailed scans of the wreckage indicate it was destroyed by a massive electrical surge, which contains a unique signature. Our scientists believe we can use this to narrow down the location of our target.

Who knows what state it will be in when we find it? Let us hope we are not too late.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random system:**
  - **Where:**
    - Is owned by The root scope
    - **None of the following:**
      - **Any System Planet:**
        - Is the capital world
  - **Random System Planet:**
    - **Where:**
      - Is not the capital
      - Is not a colony
      - Is Star: **no**
    - Remember this globally as target *"gomtuu_final_location"*
    - Set Carrier Flag: Gomtuu Final Location
- **Target "gomtuu pirate countryDebris":**
  - Destroy Ambient Object: THIS

## Options (3)

1. Continue the search.
2. This requires our Flagship.
3. Abandon the search.

## Option 1 of 3: Continue the search.

Button text key: `STH_gomtuu.6.a`

### Effects

- **Enable special project:**
  - Name: Gomtuu finally tracked down
  - Location: Event Target:Gomtuu Final Location

## Option 2 of 3: This requires our Flagship.

Button text key: `STH_gomtuu.6.b`

### Shows if

The option is only shown if:

- **For any owned fleet where:**
  - Fleet flag *"flag_ship"* is set
- **For any owned leader where:**
  - Is Heroic Leader: **yes**

### Effects

- **Enable special project:**
  - Name: Gomtuu finally tracked down
  - Location: Event Target:Gomtuu Final Location

## Option 3 of 3: Abandon the search.

Button text key: `STH_gomtuu.6.c`

### Effects

- **The owner:**
  - Medium Fixed Unity Cost: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
