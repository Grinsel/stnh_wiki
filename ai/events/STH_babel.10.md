# Babel Summit

- **Type:** Event
- **ID:** `STH_babel.10`
- **Listed in:** [Events > STH_babel](https://www.stnewhorizons.org/ai/events/groups/sth-babel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_babel&selectedEvent=STH_babel.10](https://www.stnewhorizons.org/events.html?namespace=STH_babel&selectedEvent=STH_babel.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_babel` (faction: generic, category: misc, 16 events)
- **Title:** Babel Summit (text key `STH_babel.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_heroDiplomacy1` ([image](https://www.stnewhorizons.org/pictures/heroDiplomacy1.webp))
- **Source file:** `STH_federation_babel_events.txt`

## Description

Unable to attend the conference has been a major setback to peace, let us see what the future holds.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"babel_conf_started"*

## Options (1)

1. A substantial set back.

## Option 1 of 1: A substantial set back.

Button text key: `STH_babel.10.a`

### Shows if

The option is only shown if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Influence
    - Value: at least 50

### Effects

- **The owner:**
  - Small Fixed Influence Cost: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
