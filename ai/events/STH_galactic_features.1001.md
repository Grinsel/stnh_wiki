# D'Arsay Array

- **Type:** Event
- **ID:** `STH_galactic_features.1001`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1001](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1001)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** D'Arsay Array (text key `STH_galactic_features.1001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_darsayArray1` ([image](https://www.stnewhorizons.org/pictures/darsayArray1.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

Having cleared away megatonnes of debris from the asteroid, the \[Root.Fleet.GetName\] has uncovered an ancient structure millions of years old.

Plotting the history of the object indicates it was captured in its current location after originating in the D'Arsay system several thousand lightyears away.

The structure still has a miniscule residual charge, and would require a substantial effort to restore to operation. Alternatively it could be deconstructed to harvest the rare elements that comprise its outer hull.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "darsay array asteroid.solar system":**
  - **Spawn Megastructure:**
    - Type: D'Arsay Ruined Array
    - Planet: Event Target:Darsay Array Asteroid
- **Enable special project:**
  - Name: Repair the D'Arsay Array
  - Owner: Root
  - Location: Event Target:Darsay Array Asteroid
- **Enable special project:**
  - Name: Dismantle the D'Arsay Array
  - Owner: Root
  - Location: Event Target:Darsay Array Asteroid
- **Target "darsay array asteroid":**
  - **Rename:**
    - Key: \[This.GetName\] Remnant
    - Variable String: \[This.GetName\]
  - **Repeat while:**
    - **Where:**
      - Planet Size: more than 1
    - -1 Change Planet Size

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_galactic_features.1001.a`

### Effects

- **The owner:**
  - **Random Megastructure:**
    - **Where:**
      - Is Megastructure Type: D'Arsay Ruined Array
    - Set Megastructure Flag: D'Arsay Ruined Array

### Flags set

`STH_darsay_array_ruined`

## Flags set by this event

`STH_darsay_array_ruined`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
