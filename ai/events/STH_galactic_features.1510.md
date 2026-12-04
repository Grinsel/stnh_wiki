# Rubicun Guardian

- **Type:** Event
- **ID:** `STH_galactic_features.1510`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1510](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1510)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Rubicun Guardian (text key `STH_galactic_features.1510.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `edo_god_room` ([image](https://www.stnewhorizons.org/pictures/edo_god_room.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

STATE YOUR PURPOSE.

WHY ARE YOU HERE? WHAT DO YOU INTEND TO DO TO MY CHILDREN BELOW? DO NOT INTERFERE WITH THEM.

## Trigger Conditions

The event can only fire if:

- **The source:**
  - **Not:** Is Hostile: Root
  - Country flag *"edo_god_country"* is set

## Options (4)

1. Who are you?
2. Your children?
3. We intend to claim this system.
4. We will not interfere.

## Option 1 of 4: Who are you?

Button text key: `STH_galactic_features.1510.a`

### Effects

- **Response text:** WE ARE... YOU WOULD NOT UNDERSTAND. WE ARE BESIDE THIS SPACE, BUT ALSO IN IT. NOW STATE YOUR PURPOSE.
- *Dialog only - no gameplay effects*

## Option 2 of 4: Your children?

Button text key: `STH_galactic_features.1510.b`

### Effects

- **Response text:** THEY CALL THEMSELVES EDO, MY CHILDREN BELOW. DO NOT INTERFERE WITH THEM.
- *Dialog only - no gameplay effects*

## Option 3 of 4: We intend to claim this system.

Button text key: `STH_galactic_features.1510.c`

### Effects

- **Response text:** YOU WERE WARNED.
- **The source:**
  - **Set Faction Hostility:**
    - **Target:** root
    - Become hostile towards yes
    - Set Neutral: **no**
    - Set Friendly: **no**

## Option 4 of 4: We will not interfere.

Button text key: `STH_galactic_features.1510.d`

### Effects

- **Response text:** VERY WELL.
- **The source:**
  - **Set Faction Hostility:**
    - **Target:** root
    - Become hostile towards no
    - Set Neutral: **yes**
    - Set Friendly: **no**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_custom_diplomacy`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
