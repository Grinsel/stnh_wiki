# Synth Leader Out of Commission

- **Type:** Event
- **ID:** `action.75`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.75](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.75)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** Synth Leader Out of Commission (text key `action.75.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:malfunctioning_leader.Fleet`
- **Picture:** `sth_GFX_evt_space_debris` ([image](https://www.stnewhorizons.org/pictures/space_debris.webp))
- **Source file:** `on_action_events.txt`

## Description

Commander \[malfunctioning_leader.GetName\] has suffered a terminal malfunction due to a manufacturing error.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "malfunctioning leader":**
  - **Kill leader:**
    - Class: Commander
    - Show Notification: **no**

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
