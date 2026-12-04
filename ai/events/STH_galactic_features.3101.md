# Leader injured by Mugato

- **Type:** Event
- **ID:** `STH_galactic_features.3101`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3101](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3101)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Leader injured by Mugato (text key `STH_galactic_features.3101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_mugato` ([image](https://www.stnewhorizons.org/pictures/mugato.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

The plan to round up the wild Mugato has gone terribly wrong, the beasts were not willing to go quietly and an effort to capture the animals \[mugato_leader.GetName\] was struck by one of them and severly wounded. Medical teams were able to save their life.

Our only remaining option is to send in the army to secure the area.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"mugato_leader"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Mugato World Planet
  - Remember this as target *"mugato_world_planet"*

## Options (2)

1. Send in the military.
2. Leave the Mugato.

## Option 1 of 2: Send in the military.

Button text key: `STH_galactic_features.3101.a`

### Shows if

The option is only shown if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 500

### Effects

- **The leader:**
  - -150 Add Experience
  - **Randomly choose one of:**
    - **50:**
    - **25:**
      - Gain trait: **Maimed**
    - **25:**
      - Gain trait: **Post-traumatic Stress**
- **The owner:**
  - Large Fixed Energy Cost: **yes**
  - **Enable special project:**
    - Name: Mugato, Gumatu
    - Location: Event Target:Mugato World Planet

## Option 2 of 2: Leave the Mugato.

Button text key: `STH_galactic_features.3101.b`

### Effects

- **The leader:**
  - -150 Add Experience
  - **Randomly choose one of:**
    - **50:**
    - **25:**
      - Gain trait: **Maimed**
    - **25:**
      - Gain trait: **Post-traumatic Stress**
- **The owner:**
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Mugato World Planet
    - Add deposit: **Mugato**
    - Apply modifier **"Wild Mugato"** for 2000 days

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
