# INCOMING TRANSMISSION

- **Type:** Event
- **ID:** `STH_borg_crisis.100`
- **Listed in:** [Events > STH_borg_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-borg-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_crisis&selectedEvent=STH_borg_crisis.100](https://www.stnewhorizons.org/events.html?namespace=STH_borg_crisis&selectedEvent=STH_borg_crisis.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_crisis` (faction: borg, category: crisis, 14 events)
- **Title:** INCOMING TRANSMISSION (text key `STH_borg_crisis.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `borg_room` ([image](https://www.stnewhorizons.org/pictures/borg_room.webp))
- **Source file:** `STH_borg_crisis.txt`

## Description

Resistance is futile.

## Trigger Conditions

The event can only fire if:

- **FROM:**
  - Country type is **Borg Event**

## Options (2)

1. Who are you?
2. End transmission.

## Option 1 of 2: Who are you?

Button text key: `STH_borg_crisis.100.b`

### Shows if

The option is only shown if:

- Is Borg Empire: **no**

### Effects

- **Response text:** We are the Borg. Lower your shields and surrender your ships. We will add your biological and technological distinctiveness to our own. Your culture will adapt to service us. Resistance is futile.
- *Dialog only - no gameplay effects*

## Option 2 of 2: End transmission.

Button text key: `STH_borg_crisis.100.d`

### Shows if

The option is only shown if:

- Is Borg Empire: **no**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_custom_diplomacy`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
