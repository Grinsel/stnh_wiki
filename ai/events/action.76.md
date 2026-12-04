# Synth Leader Out of Commission

- **Type:** Event
- **ID:** `action.76`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.76](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.76)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** Synth Leader Out of Commission (text key `action.76.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_throne_room` ([image](https://www.stnewhorizons.org/pictures/throne_room.webp))
- **Source file:** `on_action_events.txt`

## Description

Governor \[malfunctioning_leader.GetName\] has suffered a critical malfunction - "bricking" - following the unfortunate installation of corrupt firmware during routine maintenance.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "malfunctioning leader":**
  - **Kill leader:**
    - Class: Governor
    - Show Notification: **no**

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
